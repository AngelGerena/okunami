// Reseller sales: how each sale gets onto the partner dashboard and stays accurate (migrations 0025 and 0034).
//
// Three ways a sale reaches a reseller:
//   1. okunami.pro with the reseller's link or code: creditReferral() on the first paid plan, countRenewal() after.
//   2. Checkout on the reseller's card (okunami-reseller): markResellerSalePaid() from the Stripe webhook or the return page,
//      then countResellerRenewal() on each monthly invoice (the sale is found by its Stripe subscription).
//   3. A referral from another card (Mayra's): the lead is paid through the same card checkout ("Copy payment link"),
//      or a later okunami.pro signup with the same email lands on that lead instead of a second row.
// Refunds and disputes: reverseSale() / restoreSale(). recountFromStripe() rebuilds a sale's numbers from Stripe.
// The commission math itself lives in okunami-partner/logic.ts.
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.45.4';
import type Stripe from 'npm:stripe@17.7.0';
import { PARTNERS, UPGRADE_WINDOW_DAYS, partnerEmail } from './partners.ts';
import { alertAngel } from './notify.ts';

const DAY = 864e5;
const alertTo = () => Deno.env.get('OKUNAMI_ALERT_EMAIL') ?? 'angel@finessemedia.pro';
const money = (cents: number) => `$${(cents / 100).toFixed(2).replace(/\.00$/, '')}`;
type Lead = Record<string, unknown>;
const idOf = (v: unknown): string | null => (typeof v === 'string' ? v : (v as { id?: string } | null)?.id ?? null);

/* ---------- alerts shared with okunami-reseller ---------- */
export function leadLines(l: Lead) {
  const plan = l.plan ? `${l.plan === 'team' ? 'Business' : l.plan === 'plus' ? 'Pro Plus' : 'Pro'} ${l.billing === 'year' ? 'yearly' : 'monthly'}${l.plan === 'team' ? `, ${l.seats} cards` : ''}` : 'not chosen yet';
  return [
    `Name: ${l.full_name ?? '-'}`, `Business: ${l.business_name ?? '-'} (${l.business_type ?? '-'})`,
    `Phone: ${l.phone ?? '-'}`, `Email: ${l.email ?? '-'}`, `Address: ${l.address ?? '-'}`, `Hours: ${l.hours ?? '-'}`,
    `Pain points: ${l.pain_points ?? '-'}`, `Wants on the card: ${l.wants ?? '-'}`, `Suggested: ${l.suggestions ?? '-'}`,
    `Plan: ${plan}`,
    `Custom design: ${l.studio ? (l.studio_cents ? `yes, $${(Number(l.studio_cents) / 100).toFixed(2)}` : 'yes') : 'no'}`,
    `Language: ${l.lang === 'es' ? 'Spanish' : 'English'}`,
  ];
}
/** The "PAID" email to Angel and the reseller. Sent once per sale: only by whoever flips the sale to paid. */
export async function paidAlert(lead: Lead, amountTotalCents: number | null | undefined) {
  const partner = PARTNERS[String(lead.reseller)];
  await partnerEmail([alertTo(), ...(partner?.email ? [partner.email] : [])], `PAID: ${lead.business_name ?? lead.full_name} signed up for OKUNAMI`,
    [`${lead.full_name} paid by ${lead.payment_method === 'klarna' ? 'Klarna' : 'card'} ($${((amountTotalCents ?? 0) / 100).toFixed(2)} incl. processing fee). Time to build their card.`, ...leadLines(lead)]);
}

/* ---------- 1. okunami.pro sales with the link or code ---------- */

/** Called when a subscription is paid. Adds the sale to the reseller's dashboard the first time. Never throws. */
export async function creditReferral(db: SupabaseClient, userId: string, s: {
  plan: string; interval: string | null; seats: number | null; amountCents: number; customer?: string | null; subscription?: string | null;
}): Promise<void> {
  try {
    const { data: p } = await db.from('fc_profiles').select('id, email, full_name, created_at, referred_by').eq('id', userId).maybeSingle();
    const reseller = p?.referred_by as string | null;
    if (!p || !reseller || !PARTNERS[reseller]) return;
    if (Date.now() - new Date(p.created_at).getTime() > UPGRADE_WINDOW_DAYS * DAY) {
      console.log('referral: upgrade came after the 3-month window, not credited', userId, reseller);
      return;
    }
    const { data: existing } = await db.from('fc_reseller_leads').select('id').eq('user_id', userId).maybeSingle();
    if (existing) return;   // already on the dashboard (the webhook sees several events per purchase)
    const billing = s.interval === 'year' ? 'year' : 'month';
    const now = new Date().toISOString();
    const sale = {
      user_id: userId, status: 'paid', plan: s.plan, billing, seats: s.plan === 'team' ? s.seats : null,
      amount_cents: s.amountCents, studio: false, studio_cents: null, plan_payments: 1, paid_at: now, updated_at: now,
      stripe_customer_id: s.customer ?? null, stripe_subscription_id: s.subscription ?? null,
    };
    const partner = PARTNERS[reseller];
    const what = `${s.plan === 'plus' ? 'Pro Plus' : s.plan === 'team' ? `Business (${s.seats ?? '?'} cards)` : 'Pro'} ${billing === 'year' ? 'yearly' : 'monthly'}, ${money(s.amountCents)}`;
    const announce = () => partnerEmail([alertTo(), partner.email], `New okunami.pro sale for ${partner.name}: ${p.email ?? 'new client'}`,
      [`${p.email ?? 'A new client'} signed up on okunami.pro with ${partner.name}'s link or code and paid for ${what}.`,
       'It is on the partner dashboard now: https://okunami.pro/socio/']);

    // The same person may already be on the dashboard from another card (Mayra's) or added by hand: keep one row.
    const email = String(p.email ?? '').trim().toLowerCase();
    if (email) {
      const { data: same } = await db.from('fc_reseller_leads').select('id, status').eq('reseller', reseller).is('user_id', null).ilike('email', email)
        .order('created_at', { ascending: false }).limit(1).maybeSingle();
      if (same) {
        if (same.status === 'paid') {
          // Already sold and recorded by hand: link the account, never count the sale twice.
          await db.from('fc_reseller_leads').update({ user_id: userId, updated_at: now }).eq('id', same.id);
          await alertAngel({ subject: `Check ${partner.name}'s sale: ${p.email} also paid on okunami.pro`,
            lines: [`${p.email} paid for ${what} on okunami.pro with ${partner.name}'s link or code.`,
              'They were already marked paid on the partner dashboard, so no second sale was added. Check the amounts on that sale.'] });
          return;
        }
        await db.from('fc_reseller_leads').update({ ...sale, notes: 'Paid on okunami.pro with the reseller link or code.' }).eq('id', same.id);
        await announce();
        return;
      }
    }

    const { error } = await db.from('fc_reseller_leads').insert({
      reseller, source: 'site', lang: 'en',
      full_name: (p.full_name as string | null) || (p.email as string | null) || 'okunami.pro client',
      email: p.email, ...sale,
      notes: 'Signed up on okunami.pro with the reseller link or code.',
    });
    if (error) {
      if ((error as { code?: string }).code === '23505') return;   // another event got there first
      throw error;
    }
    await announce();
  } catch (e) {
    console.error('creditReferral failed', userId, e);
  }
}

/** One more monthly payment on a sale, up to 12. A repeated invoice never counts twice. */
async function countOnLead(db: SupabaseClient, lead: Lead, invoiceId: string): Promise<void> {
  if (lead.billing !== 'month' || lead.last_invoice_id === invoiceId) return;
  const next = Math.min(12, (Number(lead.plan_payments) || 1) + 1);
  if (next === Number(lead.plan_payments)) return;
  await db.from('fc_reseller_leads').update({ plan_payments: next, last_invoice_id: invoiceId, updated_at: new Date().toISOString() })
    .eq('id', lead.id).eq('plan_payments', lead.plan_payments);   // only if nobody counted in between
}

/** okunami.pro sale: called for each paid renewal invoice of that account. Never throws. */
export async function countRenewal(db: SupabaseClient, userId: string, invoiceId: string): Promise<void> {
  try {
    const { data: lead } = await db.from('fc_reseller_leads').select('id, billing, plan_payments, last_invoice_id').eq('user_id', userId).maybeSingle();
    if (lead) await countOnLead(db, lead, invoiceId);
  } catch (e) {
    console.error('countRenewal failed', userId, e);
  }
}

/* ---------- 2. sales made on a reseller's card ---------- */

/** A card checkout completed: mark the sale paid (once) and keep its Stripe ids for renewals and refunds.
 *  flipped is true only for the call that moved it to paid, so only that caller sends the PAID alert. */
export async function markResellerSalePaid(db: SupabaseClient, s: { leadId: string; sessionId: string; customer?: string | null; subscription?: string | null }) {
  const ids: Record<string, string> = {};
  if (s.customer) ids.stripe_customer_id = s.customer;
  if (s.subscription) ids.stripe_subscription_id = s.subscription;
  const now = new Date().toISOString();
  const { data: flipped } = await db.from('fc_reseller_leads').update({ status: 'paid', updated_at: now, ...ids })
    .eq('id', s.leadId).eq('stripe_session_id', s.sessionId).neq('status', 'paid').select('*');
  if (flipped?.length) return { flipped: true, lead: flipped[0] as Lead };
  if (Object.keys(ids).length) await db.from('fc_reseller_leads').update(ids).eq('id', s.leadId).eq('stripe_session_id', s.sessionId);
  const { data: lead } = await db.from('fc_reseller_leads').select('*').eq('id', s.leadId).maybeSingle();
  return { flipped: false, lead: (lead ?? null) as Lead | null };
}

/** A renewal invoice for a card sale. Returns true when the subscription belongs to a reseller card sale. Never throws. */
export async function countResellerRenewal(db: SupabaseClient, sx: Stripe | null, subscriptionId: string, invoiceId: string, leadIdHint?: string | null): Promise<boolean> {
  try {
    let { data: lead } = await db.from('fc_reseller_leads').select('id, billing, plan_payments, last_invoice_id').eq('stripe_subscription_id', subscriptionId).maybeSingle();
    let leadId = leadIdHint ?? null;
    if (!lead && !leadId && sx) {   // sales from before migration 0034 have no subscription id yet: the subscription metadata names the sale
      const sub = await sx.subscriptions.retrieve(subscriptionId);
      leadId = sub.metadata?.okunami_lead_id ?? null;
    }
    if (!lead && leadId) {
      const { data } = await db.from('fc_reseller_leads').select('id, billing, plan_payments, last_invoice_id').eq('id', leadId).maybeSingle();
      if (data) {
        await db.from('fc_reseller_leads').update({ stripe_subscription_id: subscriptionId }).eq('id', data.id);
        lead = data;
      }
    }
    if (!lead) return false;
    await countOnLead(db, lead, invoiceId);
    return true;
  } catch (e) {
    console.error('countResellerRenewal failed', subscriptionId, e);
    return false;
  }
}

/* ---------- refunds and disputes ---------- */

/** Finds the reseller sale behind a Stripe customer (card sale or okunami.pro sale). */
export async function saleForCustomer(db: SupabaseClient, customer: string | null): Promise<Lead | null> {
  if (!customer) return null;
  const { data: direct } = await db.from('fc_reseller_leads').select('*').eq('stripe_customer_id', customer).order('created_at', { ascending: false }).limit(1).maybeSingle();
  if (direct) return direct as Lead;
  const { data: prof } = await db.from('fc_profiles').select('id').eq('stripe_customer_id', customer).maybeSingle();
  if (!prof) return null;
  const { data: site } = await db.from('fc_reseller_leads').select('*').eq('user_id', prof.id).maybeSingle();
  return (site ?? null) as Lead | null;
}

/** A charge was fully refunded or disputed. The first payment voids the sale (it earns nothing, and anything already
 *  paid on it comes off the next payout); a renewal payment comes off the monthly count. Angel gets an email. Never throws. */
export async function reverseSale(db: SupabaseClient, sx: Stripe | null, c: { customer: string | null; chargeId: string; renewal: boolean; why: 'refund' | 'dispute' }) {
  try {
    const lead = await saleForCustomer(db, c.customer);
    if (!lead || lead.status !== 'paid') return;
    const done = (lead.refunded_charges as string[] | null) ?? [];
    if (done.includes(c.chargeId)) return;   // Stripe sent it twice
    const now = new Date().toISOString();
    const partner = PARTNERS[String(lead.reseller)]?.name ?? String(lead.reseller);
    const who = String(lead.business_name ?? lead.full_name ?? lead.email ?? 'a client');
    const word = c.why === 'refund' ? 'refunded' : 'disputed';
    if (!c.renewal) {
      await db.from('fc_reseller_leads').update({ refunded_at: now, refunded_charges: [...done, c.chargeId], updated_at: now }).eq('id', lead.id);
      await alertAngel({ subject: `${partner}'s sale ${word}: ${who}`, lines: [
        `The payment for ${who} (${partner}'s sale) was ${word}.`,
        'The sale no longer earns commission. If you already paid it out, the dashboard shows it as an amount to take off the next payout.'] });
      return;
    }
    await db.from('fc_reseller_leads').update({ refunded_charges: [...done, c.chargeId], updated_at: now }).eq('id', lead.id);
    const after = await recountFromStripe(db, sx, { ...lead, refunded_charges: [...done, c.chargeId] });
    await alertAngel({ subject: `${partner}'s sale: a monthly payment was ${word} (${who})`, lines: [
      `One monthly payment from ${who} (${partner}'s sale) was ${word}.`,
      after ? `Monthly payments now counted: ${after.plan_payments} of 12.` : 'Check the monthly payment count on the dashboard.'] });
  } catch (e) {
    console.error('reverseSale failed', c.chargeId, e);
  }
}

/** A dispute was won: undo what reverseSale did for that charge. Never throws. */
export async function restoreSale(db: SupabaseClient, sx: Stripe | null, c: { customer: string | null; chargeId: string; renewal: boolean }) {
  try {
    const lead = await saleForCustomer(db, c.customer);
    const done = (lead?.refunded_charges as string[] | null) ?? [];
    if (!lead || !done.includes(c.chargeId)) return;
    const rest = done.filter((x) => x !== c.chargeId);
    const now = new Date().toISOString();
    await db.from('fc_reseller_leads').update({ refunded_charges: rest, ...(c.renewal ? {} : { refunded_at: null }), updated_at: now }).eq('id', lead.id);
    if (c.renewal) await recountFromStripe(db, sx, { ...lead, refunded_charges: rest });
    await alertAngel({ subject: `Dispute won: ${lead.business_name ?? lead.full_name ?? lead.email}`, lines: ['The dispute was closed in your favor, so the sale earns commission again.'] });
  } catch (e) {
    console.error('restoreSale failed', c.chargeId, e);
  }
}

/* ---------- rebuild a sale's numbers from Stripe (admin "Recheck with Stripe", renewal refunds) ---------- */

/** Monthly sales: counts the paid invoices, up to 12, leaving out fully refunded or reversed ones. Also fills in missing
 *  Stripe ids, and voids the sale when its first payment was fully refunded. Returns the new numbers, or null. */
export async function recountFromStripe(db: SupabaseClient, sx: Stripe | null, lead: Lead): Promise<{ plan_payments: number; refunded: boolean } | null> {
  if (!sx) return null;
  let sub = lead.stripe_subscription_id as string | null, customer = lead.stripe_customer_id as string | null;
  if (!sub && lead.stripe_session_id) {
    const s = await sx.checkout.sessions.retrieve(String(lead.stripe_session_id));
    sub = idOf(s.subscription); customer = customer ?? idOf(s.customer);
  }
  if (!sub && lead.user_id) {
    const { data: prof } = await db.from('fc_profiles').select('stripe_subscription_id, stripe_customer_id').eq('id', lead.user_id).maybeSingle();
    sub = (prof?.stripe_subscription_id as string | null) ?? null; customer = customer ?? (prof?.stripe_customer_id as string | null) ?? null;
  }
  if (!sub) return null;
  const list = await sx.invoices.list({ subscription: sub, status: 'paid', limit: 100, expand: ['data.charge'] });
  const invoices = [...list.data].filter((inv) => (inv.amount_paid ?? 0) > 0).sort((a, b) => a.created - b.created);
  const reversed = new Set((lead.refunded_charges as string[] | null) ?? []);
  const chargeOf = (inv: Stripe.Invoice) => (inv as unknown as { charge?: Stripe.Charge | string | null }).charge ?? null;
  const isReversed = (inv: Stripe.Invoice) => {
    const ch = chargeOf(inv), chId = idOf(ch);
    return (typeof ch === 'object' && ch !== null && ch.refunded === true) || (!!chId && reversed.has(chId));
  };
  const counted = invoices.filter((inv) => !isReversed(inv)).length;
  const firstRefunded = !!invoices[0] && isReversed(invoices[0]);
  const upd: Record<string, unknown> = { stripe_subscription_id: sub, updated_at: new Date().toISOString() };
  if (customer) upd.stripe_customer_id = customer;
  const count = Math.max(1, Math.min(12, counted));
  if (lead.billing === 'month') upd.plan_payments = count;
  if (firstRefunded && !lead.refunded_at) upd.refunded_at = new Date().toISOString();
  await db.from('fc_reseller_leads').update(upd).eq('id', lead.id);
  return { plan_payments: lead.billing === 'month' ? count : Number(lead.plan_payments) || 1, refunded: firstRefunded || !!lead.refunded_at };
}
