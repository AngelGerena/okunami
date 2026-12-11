// okunami-trial: emails for the free 14-day Pro trial (migration 0035).
// Called once a day by pg_cron ('okunami-trial-sweep') with {"action":"sweep"}. Safe to call any number of times:
// each email is claimed atomically through fc_profiles.trial_notice, so a member gets each one at most once.
//   notice 1: about 4 days left      notice 2: ends tomorrow      notice 3: the trial has ended (sent within 3 days of the end)
// Members who upgraded (plan is not 'free') get nothing. Needs RESEND_API_KEY; without it the sweep does nothing and says so.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const SITE = (Deno.env.get('OKUNAMI_SITE_URL') ?? 'https://okunami.pro').replace(/\/+$/, '');
const FROM = Deno.env.get('OKUNAMI_WELCOME_FROM') ?? 'OKUNAMI <hello@okunami.pro>';
const REPLY_TO = Deno.env.get('OKUNAMI_REPLY_TO') ?? 'angel@finessemedia.pro';
const DAY = 86_400_000;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

type Stage = 1 | 2 | 3;

/** Which email is due now, if any (pure, so it is easy to check by hand). */
function due(endsAt: number, sent: number, now: number): Stage | null {
  const left = endsAt - now;
  if (left <= 0) return left > -3 * DAY && sent < 3 ? 3 : null;
  if (left <= 1 * DAY) return sent < 2 ? 2 : null;
  if (left <= 4 * DAY) return sent < 1 ? 1 : null;
  return null;
}

function message(stage: Stage, first: string, cardUrl: string | null) {
  const upgrade = `${SITE}/app`;
  const hiEn = first ? `Hi ${first},` : 'Hi there,';
  const hiEs = first ? `Hola ${first},` : 'Hola,';
  const en: Record<Stage, { subject: string; lines: string[]; cta: string }> = {
    1: { subject: 'Your OKUNAMI Pro trial ends in 4 days',
         lines: ['Your free Pro trial ends in 4 days.',
                 'When it ends, nothing is charged. Your card stays online on Lite, but a Pro design switches to a Lite design and the small OKUNAMI badge comes back.',
                 'To keep your Pro look, upgrade any time. Pro is $8 a month, cancel anytime.'],
         cta: 'Keep my Pro look' },
    2: { subject: 'Your OKUNAMI Pro trial ends tomorrow',
         lines: ['Quick heads-up: your free Pro trial ends tomorrow.',
                 'After that your card stays online on Lite, with a Lite design and the small OKUNAMI badge. Upgrade before then and nothing changes for the people who scan your card.'],
         cta: 'Upgrade to Pro' },
    3: { subject: 'Your OKUNAMI Pro trial has ended',
         lines: ['Your free Pro trial has ended, and nothing was charged.',
                 'Your card is still online on Lite, so your link and QR code keep working. If it used a Pro design, it now shows a Lite design with the small OKUNAMI badge.',
                 'Want your Pro look back? Upgrade any time and it returns right away.'],
         cta: 'Get my Pro look back' },
  };
  const es: Record<Stage, { lines: string[]; cta: string }> = {
    1: { lines: ['Tu prueba Pro gratis termina en 4 días.',
                 'Cuando termine, no se cobra nada. Tu tarjeta sigue en línea con Lite, pero un diseño Pro cambia a un diseño Lite y vuelve la pequeña insignia de OKUNAMI.',
                 'Para conservar tu diseño Pro, mejora tu plan cuando quieras. Pro cuesta $8 al mes y puedes cancelar cuando quieras.'],
         cta: 'Conservar mi diseño Pro' },
    2: { lines: ['Un aviso rápido: tu prueba Pro gratis termina mañana.',
                 'Después tu tarjeta sigue en línea con Lite, con un diseño Lite y la pequeña insignia de OKUNAMI. Si mejoras antes, nada cambia para quienes escanean tu tarjeta.'],
         cta: 'Mejorar a Pro' },
    3: { lines: ['Tu prueba Pro gratis terminó y no se cobró nada.',
                 'Tu tarjeta sigue en línea con Lite, así que tu enlace y tu código QR siguen funcionando. Si usaba un diseño Pro, ahora muestra un diseño Lite con la pequeña insignia de OKUNAMI.',
                 '¿Quieres recuperar tu diseño Pro? Mejora tu plan cuando quieras y vuelve al instante.'],
         cta: 'Recuperar mi diseño Pro' },
  };
  const E = en[stage], S = es[stage];
  const sign = 'The OKUNAMI team';
  const signEs = 'El equipo de OKUNAMI';
  const card = cardUrl ? [`Your card: ${cardUrl}`] : [];
  const cardEs = cardUrl ? [`Tu tarjeta: ${cardUrl}`] : [];
  const text = [hiEn, ...E.lines, ...card, `${E.cta}: ${upgrade}`, sign, '---', hiEs, ...S.lines, ...cardEs, `${S.cta}: ${upgrade}`, signEs].join('\n\n');
  const p = (s: string) => `<p style="margin:0 0 16px;font:16px/1.55 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#1C2640">${esc(s)}</p>`;
  const btn = (label: string) => `<p style="margin:4px 0 22px"><a href="${esc(upgrade)}" style="display:inline-block;padding:13px 22px;border-radius:999px;background:#1C2640;color:#fff;text-decoration:none;font:700 15px -apple-system,Segoe UI,Helvetica,Arial,sans-serif">${esc(label)}</a></p>`;
  const cardLine = (label: string) => cardUrl ? `<p style="margin:0 0 16px;font:15px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#4A5470">${esc(label)} <a href="${esc(cardUrl)}" style="color:#1C2640;font-weight:700">${esc(cardUrl.replace(/^https?:\/\//, ''))}</a></p>` : '';
  const html = `<div style="max-width:520px;margin:0 auto;padding:28px 20px">${p(hiEn)}${E.lines.map(p).join('')}${cardLine('Your card:')}${btn(E.cta)}${p(sign)}`
    + `<hr style="border:0;border-top:1px solid #E3E6EE;margin:26px 0">${p(hiEs)}${S.lines.map(p).join('')}${cardLine('Tu tarjeta:')}${btn(S.cta)}${p(signEs)}</div>`;
  return { subject: E.subject, text, html };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const body = await req.json().catch(() => ({}));
    if (body?.action !== 'sweep') return json({ error: 'Unknown action' }, 400);
    const resendKey = Deno.env.get('RESEND_API_KEY');
    if (!resendKey) return json({ sent: 0, reason: 'RESEND_API_KEY is not set' });

    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
    const now = Date.now();
    // Lite accounts whose trial ends within 4 days or ended in the last 3, and that still have an email to get.
    const { data: rows, error } = await db.from('fc_profiles')
      .select('id, email, full_name, trial_ends_at, trial_notice')
      .eq('plan', 'free').not('trial_ends_at', 'is', null).lt('trial_notice', 3)
      .gt('trial_ends_at', new Date(now - 3 * DAY).toISOString())
      .lt('trial_ends_at', new Date(now + 4 * DAY).toISOString())
      .limit(200);
    if (error) return json({ sent: 0, reason: error.message }, 500);

    const results: Record<string, string> = {};
    for (const r of rows ?? []) {
      const stage = due(Date.parse(r.trial_ends_at), r.trial_notice ?? 0, now);
      if (!stage || !r.email) continue;
      // Claim it first so two sweeps can never send the same email.
      const { data: claimed } = await db.from('fc_profiles').update({ trial_notice: stage })
        .eq('id', r.id).lt('trial_notice', stage).eq('plan', 'free').select('id');
      if (!claimed?.length) continue;

      const { data: card } = await db.from('fc_cards').select('slug, data').eq('owner_id', r.id).eq('published', true)
        .order('updated_at', { ascending: false }).limit(1).maybeSingle();
      const name = String((card?.data as Record<string, unknown> | undefined)?.fullName || r.full_name || '').trim();
      const first = name.split(/\s+/)[0] ?? '';
      const { subject, text, html } = message(stage, first, card?.slug ? `${SITE}/${card.slug}` : null);
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: FROM, to: [r.email], reply_to: REPLY_TO, subject, text, html }),
      });
      if (!res.ok) {
        // Give the claim back so tomorrow's sweep can try again.
        await db.from('fc_profiles').update({ trial_notice: r.trial_notice ?? 0 }).eq('id', r.id).eq('trial_notice', stage);
        results[r.id] = `failed (Resend ${res.status})`;
      } else results[r.id] = `sent notice ${stage}`;
    }
    console.log('okunami-trial sweep', results);
    return json({ sent: Object.values(results).filter((v) => v.startsWith('sent')).length, results });
  } catch (e) {
    return json({ sent: 0, reason: String((e as Error)?.message ?? e) }, 500);
  }
});
