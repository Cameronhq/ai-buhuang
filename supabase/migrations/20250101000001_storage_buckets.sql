-- ============================================================
-- Storage Buckets & RLS Policies
-- ============================================================

-- Bucket for workflow input files uploaded by users
insert into storage.buckets (id, name, public)
values ('workflow-files', 'workflow-files', false);

-- Bucket for execution output files (generated content)
insert into storage.buckets (id, name, public)
values ('execution-outputs', 'execution-outputs', false);

-- Bucket for generated files (reports, exports, etc.)
insert into storage.buckets (id, name, public)
values ('generated-files', 'generated-files', false);

-- ============================================================
-- workflow-files policies
-- Users can CRUD their own files under their user_id prefix
-- ============================================================
create policy "wf_files_select_own"
  on storage.objects for select
  using (bucket_id = 'workflow-files' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "wf_files_insert_own"
  on storage.objects for insert
  with check (bucket_id = 'workflow-files' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "wf_files_update_own"
  on storage.objects for update
  using (bucket_id = 'workflow-files' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "wf_files_delete_own"
  on storage.objects for delete
  using (bucket_id = 'workflow-files' and auth.uid()::text = (storage.foldername(name))[1]);

-- ============================================================
-- execution-outputs policies
-- ============================================================
create policy "exec_outputs_select_own"
  on storage.objects for select
  using (bucket_id = 'execution-outputs' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "exec_outputs_insert_own"
  on storage.objects for insert
  with check (bucket_id = 'execution-outputs' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "exec_outputs_update_own"
  on storage.objects for update
  using (bucket_id = 'execution-outputs' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "exec_outputs_delete_own"
  on storage.objects for delete
  using (bucket_id = 'execution-outputs' and auth.uid()::text = (storage.foldername(name))[1]);

-- ============================================================
-- generated-files policies
-- ============================================================
create policy "gen_files_select_own"
  on storage.objects for select
  using (bucket_id = 'generated-files' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "gen_files_insert_own"
  on storage.objects for insert
  with check (bucket_id = 'generated-files' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "gen_files_update_own"
  on storage.objects for update
  using (bucket_id = 'generated-files' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "gen_files_delete_own"
  on storage.objects for delete
  using (bucket_id = 'generated-files' and auth.uid()::text = (storage.foldername(name))[1]);
