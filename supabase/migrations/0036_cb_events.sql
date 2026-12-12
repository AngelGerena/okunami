-- Card back office stats: anonymous card events (views, contact saves, Book presses, shares)
-- that the owner sees in her back office. First used by Eydie's card (slug lashes-on-me).
-- Visitors never touch the table: they call cb_event_add (security definer), owners call
-- cb_stats with their session token, the same way cb_leads / cb_bookings work.
-- No names, phone numbers or IP addresses are stored: only what happened, when, and how the
-- visitor arrived (QR code, Instagram or a shared link).

create table if not exists public.cb_events (
  id bigserial primary key,
  card_slug text not null,
  kind text not null check (kind in ('view', 'save', 'book', 'share', 'call', 'text', 'qr')),
  detail text,
  src text check (src in ('qr', 'ig', 'link')),
  created_at timestamptz not null default now()
);
create index if not exists cb_events_slug_created on public.cb_events (card_slug, created_at desc);

alter table public.cb_events enable row level security;
revoke all on public.cb_events from anon, authenticated;
revoke all on sequence public.cb_events_id_seq from anon, authenticated;

create or replace function public.cb_event_add(p_slug text, p_kind text, p_detail text default null, p_src text default null)
returns jsonb
language plpgsql
security definer
set search_path to 'public', 'extensions'
as $$
begin
  if not exists (select 1 from cb_owners where card_slug = p_slug) then return jsonb_build_object('ok', false, 'error', 'card'); end if;
  if p_kind not in ('view', 'save', 'book', 'share', 'call', 'text', 'qr') then return jsonb_build_object('ok', false, 'error', 'kind'); end if;
  -- flood guard: a busy card is far below this; anything above is a script
  if (select count(*) from cb_events where card_slug = p_slug and created_at > now() - interval '1 minute') >= 120
     or (select count(*) from cb_events where card_slug = p_slug and created_at > now() - interval '1 day') >= 20000 then
    return jsonb_build_object('ok', false, 'error', 'busy');
  end if;
  insert into cb_events (card_slug, kind, detail, src)
  values (p_slug, p_kind,
          nullif(left(regexp_replace(coalesce(p_detail, ''), '[[:cntrl:]<>]', '', 'g'), 80), ''),
          case when p_src in ('qr', 'ig', 'link') then p_src else null end);
  return jsonb_build_object('ok', true);
end $$;

-- Owner stats for the last 30 days, grouped by day in Eastern Time.
create or replace function public.cb_stats(p_token text)
returns jsonb
language plpgsql
stable
security definer
set search_path to 'public', 'extensions'
as $$
declare w record; tz text := 'America/New_York'; today date; out jsonb;
begin
  select * into w from cb_who(p_token);
  if not found then raise exception 'not signed in'; end if;
  today := (now() at time zone tz)::date;
  with ev as (
    select kind, detail, src, (created_at at time zone tz)::date as d
    from cb_events where card_slug = w.card_slug and created_at > now() - interval '31 days'
  ), days as (
    select g::date as d from generate_series(today - 29, today, interval '1 day') g
  )
  select jsonb_build_object(
    'today', today,
    'days', (select jsonb_agg(jsonb_build_object(
               'day', days.d,
               'view', (select count(*) from ev where ev.d = days.d and kind = 'view'),
               'save', (select count(*) from ev where ev.d = days.d and kind = 'save'),
               'book', (select count(*) from ev where ev.d = days.d and kind = 'book'),
               'share', (select count(*) from ev where ev.d = days.d and kind = 'share')) order by days.d) from days),
    'top7', coalesce((select jsonb_agg(t) from (select detail as name, count(*) as n from ev where kind = 'book' and detail is not null and d > today - 7 group by detail order by n desc, detail limit 5) t), '[]'::jsonb),
    'top30', coalesce((select jsonb_agg(t) from (select detail as name, count(*) as n from ev where kind = 'book' and detail is not null and d > today - 30 group by detail order by n desc, detail limit 5) t), '[]'::jsonb),
    'src7', coalesce((select jsonb_object_agg(s, n) from (select coalesce(src, 'link') as s, count(*) as n from ev where kind = 'view' and d > today - 7 group by 1) t), '{}'::jsonb),
    'src30', coalesce((select jsonb_object_agg(s, n) from (select coalesce(src, 'link') as s, count(*) as n from ev where kind = 'view' and d > today - 30 group by 1) t), '{}'::jsonb)
  ) into out;
  return out;
end $$;

revoke all on function public.cb_event_add(text, text, text, text) from public;
revoke all on function public.cb_stats(text) from public;
grant execute on function public.cb_event_add(text, text, text, text) to anon, authenticated;
grant execute on function public.cb_stats(text) to anon, authenticated;

-- Keep 400 days of events.
do $$ begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('cb-events-trim', '17 4 * * *', $c$delete from public.cb_events where created_at < now() - interval '400 days'$c$);
  end if;
end $$;
