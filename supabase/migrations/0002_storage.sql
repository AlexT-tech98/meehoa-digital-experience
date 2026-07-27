-- Media Library storage bucket
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "public read media" on storage.objects
  for select using (bucket_id = 'media');

create policy "admins upload media" on storage.objects
  for insert with check (
    bucket_id = 'media' and exists (select 1 from admin_users where id = auth.uid())
  );

create policy "admins update media" on storage.objects
  for update using (
    bucket_id = 'media' and exists (select 1 from admin_users where id = auth.uid())
  );

create policy "admins delete media" on storage.objects
  for delete using (
    bucket_id = 'media' and exists (select 1 from admin_users where id = auth.uid())
  );
