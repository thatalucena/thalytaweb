-- Migração de 24/11/2026 · novos interesses do formulário (foco em web e app)
-- Rodar UMA vez no Supabase, ANTES de publicar o formulário novo:
-- SQL Editor > New query > colar tudo > Run.
-- Sem ela, os envios de landing page, sistema e app são recusados pelo banco.
-- Os valores trafego e ambos continuam aceitos só para os leads antigos.

alter table public.leads drop constraint if exists leads_interesse_check;
alter table public.leads add constraint leads_interesse_check
  check (interesse in ('landing_page', 'site', 'sistema', 'app', 'trafego', 'ambos'));
