-- Correções de segurança aplicadas em 19/12/2026 (migração security_members_only_and_signature_fix
-- e depois documents_bucket_private). Registro para referência; já estão no banco.
--
-- 1) is_active_member(): usuário logado é associado/filiado ativo (ou admin).
-- 2) finances_2026: leitura só para associados logados (anônimo sem acesso).
-- 3) documents, fixed_investments, de_meetings, meeting_pautas, pauta_updates, pautas:
--    leitura exige cadastro ativo (antes bastava estar logado).
--    Storage: arquivos do bucket "documents" só para associados ativos (ou públicos para anônimo).
-- 4) Gatilho enforce_member_signup em auth.users: conta nova só para e-mail de
--    associado/filiado ativo ou admin (antes a checagem era só no navegador).
-- 5) submit_signed_membership_ficha: o candidato não marca mais a própria assinatura como
--    validada ("verified" vira false e o resultado do navegador fica em "browser_check");
--    o PDF enviado não pode ser substituído pelo candidato. A Diretoria confere a assinatura.
-- 6) Bucket "documents" privado: o site abre os PDFs por link temporário assinado
--    (services/documentUrls.ts).

create or replace function public.is_active_member()
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (
    select 1 from public.members m
    where m.status = 'active'
      and (coalesce(m.is_associado, false) or coalesce(m.is_filiado, false))
      and lower(trim(coalesce(auth.jwt() ->> 'email', ''))) <> ''
      and lower(trim(auth.jwt() ->> 'email')) in (
        lower(trim(coalesce(m.email, ''))),
        lower(trim(coalesce(m.email_institutional, ''))),
        lower(trim(coalesce(m.email_personal, '')))
      )
  );
$$;
revoke execute on function public.is_active_member() from public, anon;
grant execute on function public.is_active_member() to authenticated, service_role;

drop policy if exists "Public and member read finances_2026" on public.finances_2026;
create policy "Members read finances_2026" on public.finances_2026
  for select to authenticated using (public.is_active_member());
revoke select on table public.finances_2026 from anon;

drop policy if exists "Authenticated read all documents" on public.documents;
create policy "Members read all documents" on public.documents
  for select to authenticated using (is_public = true or public.is_active_member());
drop policy if exists "Authenticated read fixed investments" on public.fixed_investments;
create policy "Members read fixed investments" on public.fixed_investments
  for select to authenticated using (public.is_active_member());
drop policy if exists "Authenticated read DE meetings" on public.de_meetings;
create policy "Members read DE meetings" on public.de_meetings
  for select to authenticated using (public.is_active_member());
drop policy if exists "Authenticated read meeting pautas" on public.meeting_pautas;
create policy "Members read meeting pautas" on public.meeting_pautas
  for select to authenticated using (public.is_active_member());
drop policy if exists "Authenticated read pauta updates" on public.pauta_updates;
create policy "Members read pauta updates" on public.pauta_updates
  for select to authenticated using (public.is_active_member());
drop policy if exists "Authenticated read pautas" on public.pautas;
create policy "Members read pautas" on public.pautas
  for select to authenticated using (public.is_active_member());
drop policy if exists "Restrict documents bucket select for non-members" on storage.objects;
create policy "Restrict documents bucket select for non-members" on storage.objects
  as restrictive for select to authenticated
  using ((bucket_id <> 'documents') or public.is_active_member());

create or replace function public.enforce_member_signup()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_email text := lower(trim(coalesce(new.email, '')));
begin
  if v_email <> '' and exists (select 1 from public.admins a where lower(trim(a.email)) = v_email) then
    return new;
  end if;
  if v_email <> '' and exists (
    select 1 from public.members m
    where m.status = 'active'
      and (coalesce(m.is_associado, false) or coalesce(m.is_filiado, false))
      and v_email in (lower(trim(coalesce(m.email, ''))), lower(trim(coalesce(m.email_institutional, ''))), lower(trim(coalesce(m.email_personal, ''))))
  ) then
    return new;
  end if;
  raise exception 'Cadastro permitido apenas para associados e filiados ativos.' using errcode = 'P0001';
end;
$$;
drop trigger if exists enforce_member_signup on auth.users;
create trigger enforce_member_signup before insert on auth.users
  for each row execute function public.enforce_member_signup();

-- can_upload_signed_ficha: acrescentado "and ma.signed_pdf_url is null".
-- submit_signed_membership_ficha: ver definição atual no banco (pg_get_functiondef).

update storage.buckets set public = false where id = 'documents';
