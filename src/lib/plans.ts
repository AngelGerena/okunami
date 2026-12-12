/* Pricing and plan rules live here so they can change without touching screens.
   Stripe price IDs live in Netlify env (STRIPE_PRICE_PRO, STRIPE_PRICE_TEAM, and the yearly ones later).
   Plan ids stay 'free' | 'pro' | 'plus' | 'team' to match the database; display names are Lite, Pro, Care, Business. */
import type { TemplateId } from './types';

export const APP_NAME = 'OKUNAMI';
export type PlanId = 'free' | 'pro' | 'plus' | 'team';

/** The three designs anyone can publish on the free Lite plan. Everything else is Pro. */
export const FREE_TEMPLATES: TemplateId[] = ['arch', 'header', 'swiss'];
/** What a Lite card falls back to publicly if it is set to a Pro design. Keep in sync with fc_public_card(). */
export const FREE_FALLBACK: TemplateId = 'arch';

export const isLocked = (plan: PlanId, template: string) => plan === 'free' && !FREE_TEMPLATES.includes(template as TemplateId);

/* Pro trial: new Lite accounts get every Pro design, with no badge, for their first TRIAL_DAYS days (one card, like Lite).
   After that the account is plain Lite again: the card stays online, and a Pro design shows publicly as FREE_FALLBACK.
   The server decides: fc_profiles.trial_ends_at and fc_trial_active() (migration 0035). Keep TRIAL_DAYS in step with the column default. */
export const TRIAL_DAYS = 14;
const DAY = 86_400_000;
/** Whole days left on a trial, rounded up (0 when there is no trial or it has ended). */
export const trialDaysLeft = (endsAt: string | null | undefined, now = Date.now()): number => {
  const t = endsAt ? Date.parse(endsAt) : NaN;
  return Number.isFinite(t) && t > now ? Math.ceil((t - now) / DAY) : 0;
};
/** The plan that decides which designs an account can publish: a Lite account on its Pro trial publishes like Pro. */
export const lookPlan = (plan: PlanId, trialEndsAt: string | null | undefined): PlanId => (plan === 'free' && trialDaysLeft(trialEndsAt) > 0 ? 'pro' : plan);

export interface PlanDef {
  id: PlanId; name: string; price: number; yearly: number; per: string; pitch: string; features: string[];
  featured?: boolean;
  /** How many cards the plan includes (per-card plans leave this out). */
  cards?: number;
  /** Business: the price is per card, and a team picks how many cards it needs. */
  perCard?: boolean;
}

/* Keep these prices in step with supabase/functions/_shared/okunami.ts and with the Stripe Payment Links.
   Care: the card count is one number here and in fc_card_limit() (migration 0014). */
export const PLUS_CARDS = 1;

/* Business is billed per card, with a minimum. Keep these in step with supabase/functions/_shared/okunami.ts. */
export const TEAM = { min: 3, max: 100, initial: 5, monthly: 6, yearly: 60 };
export const clampCards = (n: number): number => {
  const v = Math.round(Number(n));
  return Number.isFinite(v) ? Math.min(TEAM.max, Math.max(TEAM.min, v)) : TEAM.initial;
};
/** What a Business team pays: per month when billed monthly, per year when billed yearly. */
export const teamTotal = (cards: number, yearly: boolean): number => clampCards(cards) * (yearly ? TEAM.yearly : TEAM.monthly);

export const PLANS: PlanDef[] = [
  { id: 'free', name: 'Lite', price: 0, yearly: 0, per: 'forever', cards: 1,
    pitch: 'A clean card that gets the job done.',
    features: ['1 card', '3 Lite designs', 'Every Pro design free for your first 14 days', 'Colors, fonts and dice shuffle', 'Save to contacts, QR and link', 'Small "Made with OKUNAMI" badge'] },
  { id: 'pro', name: 'Pro', price: 8, yearly: 79, per: 'month', featured: true, cards: 3,
    pitch: 'Every design, forever growing.',
    features: ['Up to 3 cards', 'All {designs} designs', 'Every new OKUNAMI Drop, 3 to 5 designs every other month', 'Brand kit and custom fonts', 'No badge', 'Scan and save stats (coming soon)'] },
  { id: 'plus', name: 'Care', price: 16, yearly: 159, per: 'month', cards: PLUS_CARDS,
    pitch: 'We keep your card updated for you.',
    features: ['Everything in Pro', '1 card', 'Up to 2 changes a month done for you (hours, photos, prices, links, text)', 'Edit it yourself anytime too', 'Real support from our team', 'Connect a domain you already own', 'Event sections (coming soon)', 'Multiple languages on your card (coming soon)'] },
  { id: 'team', name: 'Business', price: TEAM.monthly, yearly: TEAM.yearly, per: 'card / month', perCard: true,
    pitch: 'Matching cards for your whole team. Pay only for the cards you need.',
    features: ['Everything in Pro', 'Pay per card, from 3 cards', 'Connect a domain you already own', 'Matching designs with brand lock (coming soon)', 'Team admin (coming soon)', 'Priority support, straight from our team'] },
];

/** How many cards an account may have. Keep in step with fc_card_limit() in the database. */
export const cardLimit = (plan: PlanId, seats?: number | null): number => (plan === 'team' ? Math.max(1, seats ?? TEAM.initial) : plan === 'plus' ? PLUS_CARDS : plan === 'pro' ? 3 : 1);
/** Plans that are paid (every design unlocked, no badge). */
export const isPaid = (plan: PlanId) => plan !== 'free';

/** Done-for-you work by Finesse Media (OKUNAMI Studio). Studio cards are hosted on OKUNAMI: a custom card needs Pro or Care, a custom team design needs Business.
    Custom designs never include AI agents; agents are a-la-carte, $50 each (AGENT_PRICE), plus prepaid credits.
    `includes` lists only what has been approved for each package: add to it when you confirm more. */
export const STUDIO = [
  { id: 'signature', name: 'Custom card', from: 149, needs: 'One-time fee. Your card also needs an OKUNAMI Pro or Care subscription, billed separately.',
    blurb: 'We design your card from scratch in your exact brand.',
    includes: ['A card designed from scratch in your exact brand', 'Custom animation', 'Copywriting', 'Full setup', 'One round of revisions'] },
  { id: 'portrait', name: 'Living Portrait', from: 49,
    blurb: 'Your photo becomes a short looping video of you smiling and waving.',
    includes: ['Animated from a photo you already have, or filmed live at a headshot session'] },
  { id: 'team', name: 'Custom team design', from: 249, needs: 'One-time fee. Each card also needs an OKUNAMI Business subscription, billed separately.',
    blurb: 'One custom design in your brand for the whole team, and we build every staff card so it all matches.',
    includes: ['One brand design for the whole team', 'Your first 3 staff cards built', '$35 for each extra person', 'Matching headshots'] },
] as const;

/** Custom AI agents: built by Finesse Media and placed inside a card. $50 per agent, one time, plus prepaid credits. */
export const AGENT_PRICE = 50;
export const AGENT_CONTACT = {
  whatsapp: 'https://wa.me/14079609004?text=' + encodeURIComponent("Hi Angel, I'd like to talk about a custom AI agent for my OKUNAMI card."),
  sms: 'sms:+14079609004?&body=' + encodeURIComponent("Hi Angel, I'd like to talk about a custom AI agent for my OKUNAMI card."),
};

export const STUDIO_CONTACT = {
  /** Opens WhatsApp (a chat with me). The page says so before the click. */
  whatsapp: 'https://wa.me/14079609004?text=' + encodeURIComponent("Hi Angel, I'd like to request a free consult for OKUNAMI Studio."),
  /** Used while the Founding 50 offer is open. */
  founding: 'https://wa.me/14079609004?text=' + encodeURIComponent("Hi Angel, I'd like to claim a Founding 50 spot for an OKUNAMI Studio custom design."),
  email: 'mailto:angel@finessemedia.pro?subject=' + encodeURIComponent('OKUNAMI Studio'),
  /** Text message backups with the same prefilled message, for people without WhatsApp. */
  sms: 'sms:+14079609004?&body=' + encodeURIComponent("Hi Angel, I'd like to request a free consult for OKUNAMI Studio."),
  foundingSms: 'sms:+14079609004?&body=' + encodeURIComponent("Hi Angel, I'd like to claim a Founding 50 spot for an OKUNAMI Studio custom design."),
};

/** Pro customers who want Business message me directly (the billing portal can only cancel or update a card). */
/** Business customers who want a different number of cards message me directly (the billing portal can change quantity too, but this keeps it personal). */
export const MORE_CARDS_CONTACT = (cards: number) => 'https://wa.me/14079609004?text=' + encodeURIComponent(`Hi Angel, my OKUNAMI Business account has ${cards} cards and I'd like to change that number.`);
export const BUSINESS_CONTACT = 'https://wa.me/14079609004?text=' + encodeURIComponent("Hi Angel, I'd like to move my OKUNAMI account to Business.");
/** Text message backups for the two WhatsApp links above. */
export const MORE_CARDS_SMS = (cards: number) => 'sms:+14079609004?&body=' + encodeURIComponent(`Hi Angel, my OKUNAMI Business account has ${cards} cards and I'd like to change that number.`);
export const BUSINESS_SMS = 'sms:+14079609004?&body=' + encodeURIComponent("Hi Angel, I'd like to move my OKUNAMI account to Business.");

/* Your own domain (vcard.theirsite.com). Keep in step with fc_domain_allowed() (migration 0027)
   and supabase/functions/okunami-domain (prices) and _shared/domains.ts (DOMAIN_TARGET). */
export const DOMAIN_PLANS: PlanId[] = ['plus', 'team'];
export const DOMAIN_TARGET = 'okunami.netlify.app';
export const DOMAIN_PRICE = { hookup: 39, register: 49 };
export const canUseDomain = (plan: PlanId) => DOMAIN_PLANS.includes(plan);
