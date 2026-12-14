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
    combinations as (
        select category, difficulty
        from (values ('html'), ('css'), ('js')) as categories(category)
        cross join (values ('facil'), ('medio'), ('dificil')) as difficulties(difficulty)
    ),
    matrix as (
        select matched.*
        from combinations c
        cross join lateral (
            select q.*
            from candidates q
            where lower(q.category) = c.category
              and lower(q.difficulty) = c.difficulty
            order by pg_catalog.random()
            limit 1
        ) matched
    ),
    core_topics as (
        select distinct lower(topic) as topic
        from matrix
        where topic is not null
    ),
    extras as (
        select c.*
        from candidates c
        where c.id is null
           or c.id not in (select m.id from matrix m where m.id is not null)
        order by
            case
                when not exists (
                    select 1
                    from core_topics ct
                    where ct.topic = lower(c.topic)
                ) then 0
                else 1
            end,
            pg_catalog.random()
        limit greatest(
            0,
            least(
                coalesce(p_limit, 15),
                15
            ) - (select count(*) from matrix)
        )
    ),
    selected as (
        select * from matrix
        union
        select * from extras
    ),
    final_selected as (
        select *
        from (
            select s.*, pg_catalog.row_number() over (order by pg_catalog.random()) as random_position
            from selected s
        ) randomized
        order by random_position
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
        from final_selected r
    )
    select
        pg_catalog.to_jsonb(s) - 'options' - 'random_position'
        || pg_catalog.jsonb_build_object('options', coalesce(s.shuffled_options, '[]'::jsonb))
    from shuffled s
$$;

revoke all on function public.get_quiz_questions(text, text, integer)
    from public, anon;
grant execute on function public.get_quiz_questions(text, text, integer)
    to authenticated;
