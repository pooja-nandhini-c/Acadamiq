-- First drop all existing policies on study_group_members
DROP POLICY IF EXISTS "Group members can view group membership" ON study_group_members;
DROP POLICY IF EXISTS "Users can view group memberships" ON study_group_members;

-- Create a simple, non-recursive policy
CREATE POLICY "Members can view group membership" 
ON study_group_members 
FOR SELECT 
USING (
  -- Users can see their own membership records
  auth.uid() = user_id
);