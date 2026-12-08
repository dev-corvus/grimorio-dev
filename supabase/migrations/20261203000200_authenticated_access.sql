do $$
declare
    v_table text;
    v_policy record;
    v_function regprocedure;
begin
    foreach v_table in array array['profiles', 'quiz_questions', 'quiz_attempts']
    loop
        if pg_catalog.to_regclass(pg_catalog.format('public.%I', v_table)) is not null then
            execute pg_catalog.format(
                'alter table public.%I enable row level security',
                v_table
            );
            execute pg_catalog.format(
                'revoke all on table public.%I from public, anon, authenticated',
                v_table
            );

            for v_policy in
                select policyname
                from pg_catalog.pg_policies
                where schemaname = 'public'
                    and tablename = v_table
            loop
                execute pg_catalog.format(
                    'drop policy %I on public.%I',
                    v_policy.policyname,
                    v_table
                );
            end loop;
        end if;
    end loop;

    if pg_catalog.to_regclass('public.profiles') is not null then
        execute 'grant select, update on table public.profiles to authenticated';
        execute $policy$
            create policy profiles_select_own
            on public.profiles
            for select
            to authenticated
            using (id = (select auth.uid()))
        $policy$;
        execute $policy$
            create policy profiles_update_own
            on public.profiles
            for update
            to authenticated
            using (id = (select auth.uid()))
            with check (id = (select auth.uid()))
        $policy$;
    end if;

    if pg_catalog.to_regclass('public.quiz_questions') is not null then
        execute 'grant select on table public.quiz_questions to authenticated';
        execute $policy$
            create policy quiz_questions_select_authenticated
            on public.quiz_questions
            for select
            to authenticated
            using (true)
        $policy$;
    end if;

    if pg_catalog.to_regclass('public.quiz_attempts') is not null then
        execute $ddl$
            alter table public.quiz_attempts
            add column if not exists user_id uuid
            references auth.users(id) on delete set null
        $ddl$;
        execute 'grant select, insert on table public.quiz_attempts to authenticated';
        execute $policy$
            create policy quiz_attempts_select_authenticated
            on public.quiz_attempts
            for select
            to authenticated
            using (true)
        $policy$;
        execute $policy$
            create policy quiz_attempts_insert_own
            on public.quiz_attempts
            for insert
            to authenticated
            with check (user_id = (select auth.uid()))
        $policy$;
    end if;

    for v_function in
        select p.oid::regprocedure
        from pg_catalog.pg_proc as p
        join pg_catalog.pg_namespace as n on n.oid = p.pronamespace
        where n.nspname = 'public'
            and p.proname = 'get_quiz_questions'
    loop
        execute pg_catalog.format(
            'revoke all on function %s from public, anon, authenticated',
            v_function
        );
        execute pg_catalog.format(
            'grant execute on function %s to authenticated',
            v_function
        );
    end loop;
end;
$$;
