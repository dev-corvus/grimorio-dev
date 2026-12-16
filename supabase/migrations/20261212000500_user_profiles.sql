alter table public.profiles
    add column if not exists avatar_url text,
    add column if not exists study_work text,
    add column if not exists tech_stack text[] not null default '{}';

alter table public.profiles
    drop constraint if exists profiles_study_work_length_check,
    add constraint profiles_study_work_length_check
        check (study_work is null or pg_catalog.char_length(study_work) <= 240),
    drop constraint if exists profiles_tech_stack_count_check,
    add constraint profiles_tech_stack_count_check
        check (pg_catalog.cardinality(tech_stack) <= 12);

revoke select on table public.profiles from authenticated;
grant select (id, username, avatar_url, study_work, tech_stack)
    on table public.profiles to authenticated;

drop policy if exists profiles_select_own on public.profiles;
drop policy if exists profiles_select_public on public.profiles;
create policy profiles_select_public
    on public.profiles
    for select
    to authenticated
    using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'profile-avatars',
    'profile-avatars',
    true,
    3145728,
    array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists profile_avatars_select_own on storage.objects;
create policy profile_avatars_select_own
    on storage.objects
    for select
    to authenticated
    using (
        bucket_id = 'profile-avatars'
        and (storage.foldername(name))[1] = (select auth.uid())::text
    );

drop policy if exists profile_avatars_insert_own on storage.objects;
create policy profile_avatars_insert_own
    on storage.objects
    for insert
    to authenticated
    with check (
        bucket_id = 'profile-avatars'
        and (storage.foldername(name))[1] = (select auth.uid())::text
    );

drop policy if exists profile_avatars_update_own on storage.objects;
create policy profile_avatars_update_own
    on storage.objects
    for update
    to authenticated
    using (
        bucket_id = 'profile-avatars'
        and (storage.foldername(name))[1] = (select auth.uid())::text
    )
    with check (
        bucket_id = 'profile-avatars'
        and (storage.foldername(name))[1] = (select auth.uid())::text
    );

create or replace function public.get_quiz_ranking(p_limit integer default 50)
returns setof jsonb
language sql
stable
security invoker
set search_path = public, pg_temp
as $$
    with attempts as (
        select
            q.*,
            coalesce(q.points, q.score * 100) as ranking_points,
            coalesce(p.username, nullif(btrim(q.player_name), ''), 'Jogador') as display_name,
            p.avatar_url,
            p.study_work,
            p.tech_stack
        from public.quiz_attempts q
        left join public.profiles p on p.id = q.user_id
    ),
    player_attempts as (
        select
            a.*,
            pg_catalog.row_number() over (
                partition by coalesce(a.user_id::text, lower(a.display_name))
                order by
                    a.ranking_points desc,
                    coalesce(a.duration_seconds, 2147483647) asc,
                    a.created_at asc,
                    a.id asc
            ) as player_attempt_rank
        from attempts a
    ),
    best_attempts as (
        select *
        from player_attempts
        where player_attempt_rank = 1
    ),
    ordered as (
        select
            b.*,
            pg_catalog.row_number() over (
                order by
                    b.ranking_points desc,
                    coalesce(b.duration_seconds, 2147483647) asc,
                    b.created_at asc,
                    coalesce(b.user_id::text, lower(b.display_name)) asc
            ) as position
        from best_attempts b
    )
    select pg_catalog.jsonb_build_object(
        'user_id', o.user_id,
        'position', o.position,
        'player_name', o.display_name,
        'avatar_url', o.avatar_url,
        'study_work', o.study_work,
        'tech_stack', coalesce(o.tech_stack, array[]::text[]),
        'points', o.ranking_points,
        'score', o.score,
        'total_questions', o.total_questions,
        'duration_seconds', o.duration_seconds,
        'category', o.category,
        'difficulty', o.difficulty,
        'created_at', o.created_at
    )
    from ordered o
    order by o.position
    limit greatest(1, least(coalesce(p_limit, 50), 50))
$$;

revoke all on function public.get_quiz_ranking(integer)
    from public, anon;
grant execute on function public.get_quiz_ranking(integer) to authenticated;
