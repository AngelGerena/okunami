// Stripe -> OKUNAMI. Keeps fc_profiles.plan in sync with the customer's subscription.
// Authentication is Stripe's signature (STRIPE_WEBHOOK_SECRET), so JWT checking is off for this function.
import Stripe from 'npm:stripe@17.7.0';
import { clampSeats, admin, env, planForAmount, planForPrice, siteUrl, stripe, type Plan } from '../_shared/okunami.ts';
import { addToNetlify, providerName } from '../_shared/domains.ts';
import { alertAngel } from '../_shared/notify.ts';
import { countRenewal, countResellerRenewal, creditReferral, markResellerSalePaid, paidAlert, reverseSale, restoreSale } from '../_shared/referrals.ts';

const PAID = ['active', 'trialing', 'past_due'];

function periodEnd(sub: Stripe.Subscription): string | null {
  // Newer Stripe API versions keep the period on the subscription item.
  const raw = (sub as unknown as { current_period_end?: number }).current_period_end
    ?? (sub.items?.data?.[0] as unknown as { current_period_end?: number } | undefined)?.current_period_end;
  return raw ? new Date(raw * 1000).toISOString() : null;
}

async function applySubscription(sub: Stripe.Subscription, userIdHint?: string | null) {
  const db = admin();
  const customer = typeof sub.customer === 'string' ? sub.customer : sub.customer.id;
  const priceId = sub.items?.data?.[0]?.price?.id;
  const item = sub.items?.data?.[0];
  // Website checkout sets okunami_plan. A Payment Link has no metadata, so fall back to the price id, then to the amount charged.
  const metaPlan = sub.metadata?.okunami_plan;
  const resolved: Plan | null = (metaPlan === 'pro' || metaPlan === 'plus' || metaPlan === 'team' ? metaPlan : null)
    ?? planForPrice(priceId) ?? planForAmount(item?.price?.unit_amount, item?.price?.recurring?.interval);
  const paid = PAID.includes(sub.status);
  // An unrecognised price must never grant a paid plan. It may still end one (a cancelled subscription drops to Lite).
  if (!resolved && paid) { console.error('Unrecognised subscription price; plan not changed', sub.id, priceId, item?.price?.unit_amount); return; }
  const plan: Plan = resolved ?? 'pro';
  const update: Record<string, unknown> = {
    plan: paid ? plan : 'free',
    seats: paid && plan === 'team' ? clampSeats(item?.quantity ?? sub.metadata?.okunami_seats) : null,   // Business is per card: the quantity on the subscription
    plan_status: sub.status,
    stripe_customer_id: customer,
    stripe_subscription_id: sub.id,
    current_period_end: periodEnd(sub),
    plan_interval: sub.items?.data?.[0]?.price?.recurring?.interval ?? null,
  };
  // Founding offer: the price stays only while the subscription stays active, as Pro monthly. Otherwise the spot lapses for good.
  if (sub.metadata?.okunami_founding === '1') {
    const interval = sub.items?.data?.[0]?.price?.recurring?.interval;
    const uid = userIdHint ?? sub.metadata?.okunami_user_id ?? null;
    let entitled = false;
    if (paid && plan === 'pro' && interval === 'month' && uid) {
      const { data: ok } = await db.rpc('fc_founding_activate', { p_user: uid, p_subscription: sub.id });
      entitled = !!ok;
    } else {
      await db.rpc('fc_founding_lapse', { p_subscription: sub.id });
    }
    update.founding = entitled;
  }

  // Who is this? Website checkout tells us. Otherwise use the Stripe customer we already stored, and for a Payment Link
  // (a brand new Stripe customer) match the email the buyer used to the OKUNAMI account.
  let userId: string | null = userIdHint ?? sub.metadata?.okunami_user_id ?? null;
  if (!userId) {
    const { data: byCustomer } = await db.from('fc_profiles').select('id').eq('stripe_customer_id', customer).maybeSingle();
    userId = byCustomer?.id ?? null;
  }
  if (!userId) {
    const c = await stripe().customers.retrieve(customer);
    const email = !('deleted' in c && c.deleted) ? (c as Stripe.Customer).email?.trim().toLowerCase() : null;
    if (email) {
      const { data: byEmail } = await db.from('fc_profiles').select('id').ilike('email', email).maybeSingle();
      userId = byEmail?.id ?? null;
    }
  }
  if (!userId) { console.error('No OKUNAMI account matches this subscription; nothing changed', sub.id, customer); return; }
  const { error } = await db.from('fc_profiles').update(update).eq('id', userId);
  if (error) throw error;
  // A reseller's client who signed up with their link or code: the first paid plan goes on the reseller's dashboard.
  // A checkout on a reseller's card is already that reseller's sale (okunami_lead_id), so it is never added twice.
  if (paid && sub.status !== 'trialing' && !sub.metadata?.okunami_lead_id) {
    await creditReferral(db, userId, {
      plan, interval: item?.price?.recurring?.interval ?? null, seats: (update.seats as number | null) ?? null,
      amountCents: (item?.price?.unit_amount ?? 0) * (item?.quantity ?? 1), customer, subscription: sub.id,
    });
  }
}

/** Domain Hookup / registration paid: hand it to Angel. Runs once per request (only a pending row moves on). */
async function applyDomainPayment(session: Stripe.Checkout.Session) {
  const db = admin();
  const id = session.metadata?.okunami_domain_id;
  if (!id) return;
  const { data: rows } = await db.from('fc_card_domains')
    .update({ status: 'requested', paid_cents: session.amount_total ?? 0, updated_at: new Date().toISOString() })
    .eq('id', id).eq('status', 'pending_payment').select('domain, method, provider, contact_phone, card_id, owner_id');
  const row = rows?.[0];
  if (!row) return;   // already handled (Stripe can send an event twice)
  await addToNetlify(row.domain).catch(() => 'failed');
  const { data: card } = await db.from('fc_cards').select('data').eq('id', row.card_id).maybeSingle();
  const { data: owner } = await db.from('fc_profiles').select('email, full_name').eq('id', row.owner_id).maybeSingle();
  const d = (card?.data ?? {}) as Record<string, string>;
  const who = d.business || d.fullName || owner?.full_name || owner?.email || 'A client';
  const paid = `$${((session.amount_total ?? 0) / 100).toFixed(2)}`;
  const what = row.method === 'register' ? 'Domain registration + hookup' : 'Domain Hookup';
  const link = `${siteUrl()}/app/admin?tab=domains`;
  await alertAngel({
    subject: `New ${what}: ${who} (${paid} paid)`,
    lines: [
      `${who} paid ${paid} for a ${what}.`,
      row.method === 'register' ? `Domain they want: ${row.domain}` : `Domain to connect: ${row.domain}`,
      `Where they bought it: ${providerName(row.provider)}.`,
      `Reach them at ${row.contact_phone || owner?.email || 'no contact given'}.`,
      'They were told you will reach out within 1 business day.',
    ],
    link: { href: link, label: 'Open Domain Hookups' },
    wa: { 1: who, 2: row.domain, 3: providerName(row.provider), 4: row.contact_phone || owner?.email || '-', 5: link },
  });
}

const idOf = (v: unknown): string | null => (typeof v === 'string' ? v : (v as { id?: string } | null)?.id ?? null);

/** A checkout on a reseller's card finished. Marks the sale paid even when the buyer closed the tab before returning
 *  to the card. Whoever flips it to paid (this or the card's return page) sends the one PAID email. */
async function applyResellerCheckout(session: Stripe.Checkout.Session) {
  const leadId = session.metadata?.okunami_lead_id;
  if (!leadId || session.status !== 'complete') return;
  if (session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') return;   // async methods finish later
  const db = admin();
  const r = await markResellerSalePaid(db, { leadId, sessionId: session.id, customer: idOf(session.customer), subscription: idOf(session.subscription) });
  await db.rpc('fc_studio_mark_paid', { p_session: session.id });
  if (r.flipped && r.lead) await paidAlert(r.lead, session.amount_total);
}

/** Which subscription an invoice belongs to, across Stripe API versions. */
function invoiceSubscription(inv: Stripe.Invoice): { id: string | null; leadId: string | null } {
  const i = inv as unknown as { subscription?: unknown; subscription_details?: { metadata?: Record<string, string> };
    parent?: { subscription_details?: { subscription?: unknown; metadata?: Record<string, string> } } };
  return {
    id: idOf(i.subscription) ?? idOf(i.parent?.subscription_details?.subscription),
    leadId: i.subscription_details?.metadata?.okunami_lead_id ?? i.parent?.subscription_details?.metadata?.okunami_lead_id ?? null,
  };
}

/** Was this charge a renewal (not the first payment of the sale)? */
async function isRenewalCharge(charge: Stripe.Charge): Promise<boolean> {
  const inv = idOf((charge as unknown as { invoice?: unknown }).invoice);
  if (!inv) return false;
  const i = await stripe().invoices.retrieve(inv);
  return i.billing_reason === 'subscription_cycle';
}

Deno.serve(async (req) => {
  const sig = req.headers.get('stripe-signature');
  if (!sig) return new Response('Missing signature', { status: 400 });
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(raw, sig, env('STRIPE_WEBHOOK_SECRET'), undefined, Stripe.createSubtleCryptoProvider());
  } catch (e) {
    console.error('bad signature', e);
    return new Response('Bad signature', { status: 400 });
  }
  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === 'payment' && session.metadata?.okunami_kind === 'domain') {
          if (session.payment_status === 'paid') await applyDomainPayment(session);
          break;
        }
        if (session.mode === 'subscription' && session.metadata?.okunami_lead_id) await applyResellerCheckout(session);
        if (session.mode === 'subscription' && session.subscription) {
          const sub = await stripe().subscriptions.retrieve(typeof session.subscription === 'string' ? session.subscription : session.subscription.id);
          await applySubscription(sub, session.client_reference_id);
        }
        break;
      }
      case 'checkout.session.async_payment_succeeded': {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === 'subscription' && session.metadata?.okunami_lead_id) await applyResellerCheckout(session);
        break;
      }
      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.metadata?.okunami_kind === 'domain') {
          // An abandoned Domain Hookup checkout: drop the pending request so the owner can start again.
          await admin().from('fc_card_domains').update({ status: 'canceled', updated_at: new Date().toISOString() })
            .eq('id', session.metadata.okunami_domain_id ?? '').eq('status', 'pending_payment');
          break;
        }
        await admin().rpc('fc_founding_release_session', { p_session: session.id });   // an unpaid checkout frees its founding spot
        break;
      }
      case 'invoice.paid': {
        // Monthly renewals of a reseller's okunami.pro sale count toward the 12 plan payments that earn commission.
        // Card sales (on a reseller's card or from Mayra's referrals) are found by their subscription; okunami.pro sales by the account.
        const inv = event.data.object as Stripe.Invoice;
        if (inv.billing_reason === 'subscription_cycle' && inv.id) {
          const s = invoiceSubscription(inv);
          const cardSale = s.id ? await countResellerRenewal(admin(), stripe(), s.id, inv.id, s.leadId) : false;
          const customer = idOf(inv.customer);
          if (!cardSale && customer) {
            const { data: prof } = await admin().from('fc_profiles').select('id').eq('stripe_customer_id', customer).maybeSingle();
            if (prof?.id) await countRenewal(admin(), prof.id, inv.id);
          }
        }
        break;
      }
      case 'charge.refunded': {
        // A full refund takes the payment off a reseller's sale. A partial refund (for example a fee) changes nothing.
        const charge = event.data.object as Stripe.Charge;
        if (charge.refunded) {
          await reverseSale(admin(), stripe(), { customer: idOf(charge.customer), chargeId: charge.id, renewal: await isRenewalCharge(charge), why: 'refund' });
        }
        break;
      }
      case 'charge.dispute.created':
      case 'charge.dispute.closed': {
        const dispute = event.data.object as Stripe.Dispute;
        const charge = await stripe().charges.retrieve(idOf(dispute.charge) ?? '');
        const renewal = await isRenewalCharge(charge);
        if (event.type === 'charge.dispute.created') await reverseSale(admin(), stripe(), { customer: idOf(charge.customer), chargeId: charge.id, renewal, why: 'dispute' });
        else if (dispute.status === 'won') await restoreSale(admin(), stripe(), { customer: idOf(charge.customer), chargeId: charge.id, renewal });
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
      case 'customer.subscription.paused':
      case 'customer.subscription.resumed':
        await applySubscription(event.data.object as Stripe.Subscription);
        break;
      default:
        break; // ignore everything else
    }
    return new Response(JSON.stringify({ received: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    console.error('webhook handling failed', event.type, e);
    return new Response('Handler error', { status: 500 }); // Stripe retries
  }
});
