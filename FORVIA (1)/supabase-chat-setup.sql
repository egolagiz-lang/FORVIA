create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nickname text not null check (char_length(btrim(nickname)) between 1 and 24),
  message text not null check (char_length(btrim(message)) between 1 and 500)
);

alter table public.chat_messages enable row level security;

grant select, insert on table public.chat_messages to anon;

drop policy if exists "Anyone can read chat messages" on public.chat_messages;
create policy "Anyone can read chat messages"
  on public.chat_messages
  for select
  to anon
  using (true);

drop policy if exists "Anyone can send valid chat messages" on public.chat_messages;
create policy "Anyone can send valid chat messages"
  on public.chat_messages
  for insert
  to anon
  with check (
    char_length(btrim(nickname)) between 1 and 24
    and char_length(btrim(message)) between 1 and 500
  );

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'chat_messages'
  ) then
    alter publication supabase_realtime add table public.chat_messages;
  end if;
end
$$;
