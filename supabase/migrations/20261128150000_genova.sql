-- Genova : tables de synchronisation et de notifications.
-- Chaque utilisateur ne peut lire et modifier QUE ses propres lignes (Row Level Security).

-- 1. Les données de l'appli (progression, agenda, réglages), une ligne par utilisateur.
create table if not exists public.user_state (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.user_state enable row level security;

drop policy if exists "user_state: lecture perso" on public.user_state;
drop policy if exists "user_state: ajout perso" on public.user_state;
drop policy if exists "user_state: modif perso" on public.user_state;
drop policy if exists "user_state: suppression perso" on public.user_state;
create policy "user_state: lecture perso" on public.user_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "user_state: ajout perso" on public.user_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "user_state: modif perso" on public.user_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "user_state: suppression perso" on public.user_state for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.user_state to authenticated;

-- 2. Les appareils abonnés aux notifications push (téléphone, PC…).
create table if not exists public.push_subscriptions (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  endpoint   text not null unique,
  p256dh     text not null,
  auth       text not null,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);
alter table public.push_subscriptions enable row level security;

drop policy if exists "push: lecture perso" on public.push_subscriptions;
drop policy if exists "push: ajout perso" on public.push_subscriptions;
drop policy if exists "push: modif perso" on public.push_subscriptions;
drop policy if exists "push: suppression perso" on public.push_subscriptions;
create policy "push: lecture perso" on public.push_subscriptions for select to authenticated using ((select auth.uid()) = user_id);
create policy "push: ajout perso" on public.push_subscriptions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "push: modif perso" on public.push_subscriptions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "push: suppression perso" on public.push_subscriptions for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.push_subscriptions to authenticated;

-- 3. Les rappels déjà envoyés (pour ne jamais envoyer deux fois le même).
--    Aucune règle d'accès pour les utilisateurs : seule la fonction serveur y touche.
create table if not exists public.sent_reminders (
  user_id uuid not null references auth.users (id) on delete cascade,
  key     text not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.sent_reminders enable row level security;

-- 4. Extensions pour lancer la fonction de rappels chaque minute.
create extension if not exists pg_cron;
create extension if not exists pg_net;
