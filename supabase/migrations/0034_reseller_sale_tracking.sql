-- Migration 0034: reseller sale tracking fixes (Dec 2026). Commission rates and terms do not change.
--
-- 1. Sales made on a reseller's card (and Mayra's referrals paid through that checkout) keep their Stripe customer and
--    subscription, so each monthly renewal is counted (up to 12) the same way okunami.pro sales already were.
-- 2. The Stripe webhook marks a card sale paid when the checkout completes, even if the buyer closed the tab.
-- 3. A fully refunded or disputed first payment sets refunded_at: the sale stops earning, and commission already paid
--    on it shows as an amount to take off the next payout. refunded_charges keeps the charges already handled, so a
--    repeated Stripe event never counts twice, and a won dispute can be undone.
-- Safe to run more than once.

alter table public.fc_reseller_leads
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists refunded_at timestamptz,
  add column if not exists refunded_charges text[] not null default '{}';

create index if not exists fc_reseller_leads_stripe_customer on public.fc_reseller_leads (stripe_customer_id) where stripe_customer_id is not null;
create index if not exists fc_reseller_leads_stripe_subscription on public.fc_reseller_leads (stripe_subscription_id) where stripe_subscription_id is not null;
create index if not exists fc_reseller_leads_email_lower on public.fc_reseller_leads (reseller, lower(email)) where user_id is null;

comment on column public.fc_reseller_leads.refunded_at is 'First payment fully refunded or disputed: the sale earns nothing (okunami-partner logic.ts counts()).';
comment on column public.fc_reseller_leads.refunded_charges is 'Stripe charges already taken off this sale (refunds and open or lost disputes).';

notify pgrst, 'reload schema';
