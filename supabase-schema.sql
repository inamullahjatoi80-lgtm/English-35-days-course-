create table if not exists public.admissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  father_name text not null,
  grade text not null,
  madrasa text not null,
  age integer not null,
  mobile text not null,
  slip_path text,
  created_at timestamptz not null default now()
);

alter table public.admissions enable row level security;

drop policy if exists "Allow admission form insert" on public.admissions;
create policy "Allow admission form insert"
  on public.admissions
  for insert
  to anon, authenticated
  with check (true);

insert into storage.buckets (id, name, public)
values ('admission-slips', 'admission-slips', false)
on conflict (id) do nothing;
