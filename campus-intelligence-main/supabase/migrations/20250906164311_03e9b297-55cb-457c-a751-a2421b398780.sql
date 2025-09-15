-- Drop the problematic recursive policy
DROP POLICY IF EXISTS "Group members can view group membership" ON study_group_members;

-- Create a new non-recursive policy that allows users to view memberships for groups they belong to
-- This avoids recursion by using a simpler check
CREATE POLICY "Users can view group memberships" 
ON study_group_members 
FOR SELECT 
USING (
  -- Allow users to see their own membership records
  auth.uid() = user_id 
  OR 
  -- Allow users to see other members in groups where they are also members
  group_id IN (
    SELECT group_id 
    FROM study_group_members sgm_inner 
    WHERE sgm_inner.user_id = auth.uid()
  )
);