-- ============================================================
-- AGENDA NOIR — Supabase Schema
-- Execute no SQL Editor do Supabase
-- ============================================================

-- CLIENTS
create table if not exists clients (
  id         bigserial primary key,
  user_id    uuid references auth.users on delete cascade not null,
  name       text not null,
  phone      text,
  email      text,
  notes      text,
  created_at timestamptz default now()
);
alter table clients enable row level security;
create policy "users manage own clients" on clients
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- SERVICES
create table if not exists services (
  id          bigserial primary key,
  user_id     uuid references auth.users on delete cascade not null,
  name        text not null,
  category    text default 'Outros',
  duration    integer default 60,
  price       numeric(10,2) default 0,
  description text,
  created_at  timestamptz default now()
);
alter table services enable row level security;
create policy "users manage own services" on services
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- PROFESSIONALS
create table if not exists professionals (
  id         bigserial primary key,
  user_id    uuid references auth.users on delete cascade not null,
  name       text not null,
  specialty  text,
  bio        text,
  avatar     text,
  color      text,
  created_at timestamptz default now()
);
alter table professionals enable row level security;
create policy "users manage own professionals" on professionals
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- APPOINTMENTS
create table if not exists appointments (
  id                bigserial primary key,
  user_id           uuid references auth.users on delete cascade not null,
  client_id         bigint references clients(id) on delete set null,
  client_name       text,
  service_id        bigint references services(id) on delete set null,
  service_name      text,
  professional_id   bigint references professionals(id) on delete set null,
  professional_name text,
  date              date not null,
  time              time not null,
  status            text default 'agendado',
  price             numeric(10,2) default 0,
  duration          integer default 60,
  notes             text,
  created_at        timestamptz default now()
);
alter table appointments enable row level security;
create policy "users manage own appointments" on appointments
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Indexes for performance
create index if not exists idx_appointments_user_id on appointments(user_id);
create index if not exists idx_appointments_date on appointments(date);
create index if not exists idx_clients_user_id on clients(user_id);
create index if not exists idx_services_user_id on services(user_id);
create index if not exists idx_professionals_user_id on professionals(user_id);
