create table if not exists public.login_rate_limits (
    scope text not null check (scope in ('identifier', 'ip')),
    key_hash text not null check (key_hash ~ '^[0-9a-f]{64}$'),
    window_started_at timestamptz not null,
    attempt_count integer not null check (attempt_count > 0),
    primary key (scope, key_hash)
);

alter table public.login_rate_limits enable row level security;
revoke all on table public.login_rate_limits from anon, authenticated;
grant select, insert, update, delete on table public.login_rate_limits to service_role;

create index if not exists login_rate_limits_window_started_at_idx
    on public.login_rate_limits (window_started_at);

create or replace function public.consume_login_attempt(
    p_identifier_hash text,
    p_ip_hash text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_now timestamptz := pg_catalog.clock_timestamp();
    v_identifier_attempts integer;
    v_ip_attempts integer;
begin
    if p_identifier_hash is null
        or p_identifier_hash !~ '^[0-9a-f]{64}$'
        or p_ip_hash is null
        or p_ip_hash !~ '^[0-9a-f]{64}$' then
        raise exception 'Invalid rate-limit key';
    end if;

    insert into public.login_rate_limits (scope, key_hash, window_started_at, attempt_count)
    values ('identifier', p_identifier_hash, v_now, 1)
    on conflict (scope, key_hash) do update
    set window_started_at = case
            when public.login_rate_limits.window_started_at <= v_now - interval '15 minutes'
                then v_now
            else public.login_rate_limits.window_started_at
        end,
        attempt_count = case
            when public.login_rate_limits.window_started_at <= v_now - interval '15 minutes'
                then 1
            else public.login_rate_limits.attempt_count + 1
        end
    returning attempt_count into v_identifier_attempts;

    insert into public.login_rate_limits (scope, key_hash, window_started_at, attempt_count)
    values ('ip', p_ip_hash, v_now, 1)
    on conflict (scope, key_hash) do update
    set window_started_at = case
            when public.login_rate_limits.window_started_at <= v_now - interval '15 minutes'
                then v_now
            else public.login_rate_limits.window_started_at
        end,
        attempt_count = case
            when public.login_rate_limits.window_started_at <= v_now - interval '15 minutes'
                then 1
            else public.login_rate_limits.attempt_count + 1
        end
    returning attempt_count into v_ip_attempts;

    if pg_catalog.random() < 0.01 then
        delete from public.login_rate_limits
        where window_started_at < v_now - interval '1 day';
    end if;

    return v_identifier_attempts <= 10 and v_ip_attempts <= 50;
end;
$$;

revoke all on function public.consume_login_attempt(text, text) from public, anon, authenticated;
grant execute on function public.consume_login_attempt(text, text) to service_role;

create or replace function public.create_profile_from_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_username text := pg_catalog.lower(pg_catalog.btrim(new.raw_user_meta_data ->> 'username'));
begin
    if v_username is not null and v_username <> '' then
        insert into public.profiles (id, username)
        values (new.id, v_username)
        on conflict (id) do update
        set username = excluded.username;
    end if;

    return new;
end;
$$;

revoke all on function public.create_profile_from_auth_user() from public, anon, authenticated;

create trigger zzz_grimorio_profile_from_auth_user
after insert on auth.users
for each row
execute function public.create_profile_from_auth_user();
