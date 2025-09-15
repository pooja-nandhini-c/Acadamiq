-- Enable RLS and add policies for study_groups and study_group_members

-- study_groups
alter table public.study_groups enable row level security;

-- Allow authenticated users to read all study groups
create policy "study_groups_select_all_authenticated"
  on public.study_groups
  for select
  to authenticated
  using (true);

-- Allow authenticated users to create groups they own
create policy "study_groups_insert_own"
  on public.study_groups
  for insert
  to authenticated
  with check (created_by = auth.uid());

-- Allow group creators to update their own groups
create policy "study_groups_update_own"
  on public.study_groups
  for update
  to authenticated
  using (created_by = auth.uid())
  with check (created_by = auth.uid());

-- study_group_members
alter table public.study_group_members enable row level security;

-- Allow authenticated users to read memberships (needed for counts and membership checks)
create policy "study_group_members_select_all_authenticated"
  on public.study_group_members
  for select
  to authenticated
  using (true);

-- Allow users to join (insert) themselves into a group
create policy "study_group_members_insert_self"
  on public.study_group_members
  for insert
  to authenticated
  with check (user_id = auth.uid());

-- Allow users to see and manage their own membership rows
create policy "study_group_members_update_delete_self"
  on public.study_group_members
  for update using (user_id = auth.uid())
  to authenticated
  with check (user_id = auth.uid());

create policy "study_group_members_delete_self"
  on public.study_group_members
  for delete
  to authenticated
  using (user_id = auth.uid());


