
-- ==========================================
-- MONIXA TECHNOLOGIES
-- Database Foundation v0.1
-- ==========================================

create extension if not exists pgcrypto;

-- 1. USER PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'shop_admin'
    check (role in ('super_admin', 'shop_admin', 'cashier')),
  status text not null default 'active'
    check (status in ('active', 'inactive', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. ORGANIZATIONS / SHOPS
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid references auth.users(id),
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended')),
  created_at timestamptz not null default now()
);

-- 3. ORGANIZATION MEMBERS
create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null
    references public.organizations(id) on delete cascade,
  user_id uuid not null
    references auth.users(id) on delete cascade,
  role text not null default 'cashier'
    check (role in ('shop_admin', 'cashier')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

-- 4. INDEXES
create index if not exists idx_profiles_role
on public.profiles(role);

create index if not exists idx_organizations_owner
on public.organizations(owner_id);

create index if not exists idx_members_user
on public.organization_members(user_id);

create index if not exists idx_members_org
on public.organization_members(organization_id);

-- 5. SUPER ADMIN CHECK FUNCTION
create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'super_admin'
      and status = 'active'
  );
$$;

-- 6. ENABLE ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;

-- 7. PROFILE POLICIES
drop policy if exists "Read own profile or super admin"
on public.profiles;

create policy "Read own profile or super admin"
on public.profiles
for select
to authenticated
using (
  id = auth.uid()
  or public.is_super_admin()
);

-- 8. ORGANIZATION POLICIES
drop policy if exists "Super admin manages organizations"
on public.organizations;

create policy "Super admin manages organizations"
on public.organizations
for all
to authenticated
using (public.is_super_admin())
with check (public.is_super_admin());

drop policy if exists "Members can view their organizations"
on public.organizations;

create policy "Members can view their organizations"
on public.organizations
for select
to authenticated
using (
  exists (
    select 1
    from public.organization_members m
    where m.organization_id = organizations.id
      and m.user_id = auth.uid()
  )
);

-- 9. ORGANIZATION MEMBER POLICIES
drop policy if exists "Super admin manages members"
on public.organization_members;

create policy "Super admin manages members"
on public.organization_members
for all
to authenticated
using (public.is_super_admin())
with check (public.is_super_admin());

drop policy if exists "Users can view own memberships"
on public.organization_members;

create policy "Users can view own memberships"
on public.organization_members
for select
to authenticated
using (user_id = auth.uid());

-- ==========================================
-- END OF MONIXA FOUNDATION DATABASE
-- ==========================================
