drop function if exists public.get_quiz_questions(text, text, integer);

create function public.get_quiz_questions(
    p_category text default 'mix',
    p_difficulty text default 'mix',
    p_limit integer default 15
)
returns setof jsonb
language sql
stable
security invoker
set search_path = public, pg_temp
as $$
    with candidates as (
        select q.*
        from public.quiz_questions q
        where
            (
                p_category is null
                or lower(p_category) in ('mix', 'misto', 'all')
                or lower(q.category) = lower(p_category)
            )
            and
            (
                p_difficulty is null
                or lower(p_difficulty) in ('mix', 'misto', 'all')
                or lower(q.difficulty) = lower(p_difficulty)
            )
    ),
    randomized as (
        select c.*
        from candidates c
        order by pg_catalog.random()
        limit greatest(1, least(coalesce(p_limit, 15), 15))
    ),
    shuffled as (
        select
            r.*,
            (
                select pg_catalog.jsonb_agg(
                    option_value.value
                    order by pg_catalog.random()
                )
                from pg_catalog.jsonb_array_elements(r.options) as option_value(value)
            ) as shuffled_options
        from randomized r
    )
    select
        pg_catalog.to_jsonb(s) - 'options'
        || pg_catalog.jsonb_build_object('options', coalesce(s.shuffled_options, '[]'::jsonb))
    from shuffled s
$$;

revoke all on function public.get_quiz_questions(text, text, integer)
    from public, anon;
grant execute on function public.get_quiz_questions(text, text, integer)
    to authenticated;
