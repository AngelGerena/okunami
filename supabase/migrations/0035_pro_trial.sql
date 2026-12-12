-- Migration 0035: 14-day Pro trial for new accounts.
-- New members get every Pro design, with no badge, on their one card for 14 days. No credit card.
-- When the trial ends nothing is charged: the account is plain Lite again, the card stays online,
-- and a Pro design shows publicly as the free fallback ('arch') with the badge, exactly like any Lite card.
-- Accounts that existed before this migration keep Lite as it was (trial_ends_at stays null).
-- The trial never changes fc_profiles.plan, so billing, the admin portal and the card limit (1) are untouched.

alter table public.fc_profiles add column if not exists trial_ends_at timestamptz;
alter table public.fc_profiles add column if not exists trial_notice int not null default 0;
comment on column public.fc_profiles.trial_ends_at is 'End of the free 14-day Pro trial (new accounts only). Null: no trial.';
comment on column public.fc_profiles.trial_notice is 'Trial emails sent by okunami-trial: 1 = 4 days left, 2 = ends tomorrow, 3 = ended.';
-- Only rows created from now on get a trial. Members cannot change either column (they may only update full_name).
alter table public.fc_profiles alter column trial_ends_at set default (now() + interval '14 days');

-- True while a Lite account is inside its trial.
create or replace function public.fc_trial_active(p_user uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select plan = 'free' and trial_ends_at > now() from public.fc_profiles where id = p_user), false);
$$;
revoke execute on function public.fc_trial_active(uuid) from public, anon;
grant execute on function public.fc_trial_active(uuid) to authenticated;

-- Public card: a Lite card on its trial shows its chosen design with no badge.
create or replace function public.fc_public_card(p_slug text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', c.id, 'slug', c.slug,
    'template', case when coalesce(p.plan, 'free') = 'free' and not coalesce(p.trial_ends_at > now(), false)
                      and c.template not in ('arch','header','swiss') then 'arch' else c.template end,
    'data', c.data, 'theme', c.theme, 'published', c.published, 'updated_at', c.updated_at,
    'badge', coalesce(p.plan, 'free') = 'free' and not coalesce(p.trial_ends_at > now(), false))
  from public.fc_cards c left join public.fc_profiles p on p.id = c.owner_id
  where c.slug = p_slug and c.published limit 1;
$$;
grant execute on function public.fc_public_card(text) to anon, authenticated;

-- Daily trial emails (4 days left, ends tomorrow, ended), sent by the okunami-trial edge function.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.unschedule(jobid) from cron.job where jobname = 'okunami-trial-sweep';
select cron.schedule(
  'okunami-trial-sweep',
  '17 15 * * *',   -- 10:17 AM Eastern (11:17 AM during daylight time)
  $$select net.http_post(
      url := 'https://hrwzzpmltpsqyynmmeof.supabase.co/functions/v1/okunami-trial',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := '{"action": "sweep"}'::jsonb,
      timeout_milliseconds := 30000
    );$$
);
