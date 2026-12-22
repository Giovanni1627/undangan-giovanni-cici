-- 1) Buat akun di Authentication > Users. 2) Ganti email di bawah, lalu jalankan.
alter view public.rekap_rsvp set (security_invoker = true);
revoke all on public.rekap_rsvp from anon, authenticated;
grant select on public.rekap_rsvp to authenticated;
grant select on public.rsvp to authenticated;
drop policy if exists admin_baca on public.rsvp;
create policy admin_baca on public.rsvp for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
update auth.users
  set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'
  where email = 'GANTI_EMAIL_ADMIN';
