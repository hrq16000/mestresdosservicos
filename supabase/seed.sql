-- =====================================================================
-- Seed de desenvolvimento local (executado por `supabase db reset`).
-- NUNCA roda em produção — é aplicado apenas pelo Supabase CLI local.
-- =====================================================================

-- 1) Usuário admin de teste ------------------------------------------------
--    login: admin@local.test   senha: admin123
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data
)
values (
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-0000000ad311',
  'authenticated', 'authenticated',
  'admin@local.test',
  crypt('admin123', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}',
  '{"name":"Admin Local"}'
)
on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, identity_data, provider, created_at, updated_at)
values (
  gen_random_uuid(),
  '00000000-0000-0000-0000-0000000ad311',
  '00000000-0000-0000-0000-0000000ad311',
  '{"sub":"00000000-0000-0000-0000-0000000ad311","email":"admin@local.test"}',
  'email', now(), now()
)
on conflict do nothing;

insert into public.user_roles (user_id, role)
values ('00000000-0000-0000-0000-0000000ad311', 'admin')
on conflict (user_id, role) do nothing;

-- 2) Configurações padrão do site -----------------------------------------
insert into public.seo_overrides (path, title, description, keywords)
values
  ('/', 'Mestre dos Serviços — assistência técnica em Curitiba (dev local)',
       'Ambiente local de desenvolvimento. Conteúdo de exemplo.', 'assistência técnica, curitiba'),
  ('/informatica', 'Informática — Mestre dos Serviços (dev local)',
       'Ambiente local de desenvolvimento. Conteúdo de exemplo.', 'informatica, notebook, curitiba')
on conflict (path) do nothing;

insert into public.service_price_overrides (key, category, item, price, duration)
values
  ('local-rapido', 'Serviços rápidos', 'Serviço rápido (exemplo local)', 'R$ 99,99', '30 min'),
  ('local-visita', 'Visita técnica', 'Diagnóstico em bancada (exemplo local)', 'R$ 299,99', '2 h')
on conflict (key) do nothing;
