alter table public.quiz_attempts
    drop constraint if exists quiz_attempts_difficulty_check;

alter table public.quiz_attempts
    add constraint quiz_attempts_difficulty_check
    check (difficulty in ('facil', 'medio', 'dificil', 'mix'));
