-- Drop the current policy that still has recursion potential
DROP POLICY IF EXISTS "Users can view group memberships" ON study_group_members;

-- Create a security definer function to check group membership without recursion
CREATE OR REPLACE FUNCTION public.is_group_member(group_uuid uuid, user_uuid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM study_group_members
    WHERE group_id = group_uuid
      AND user_id = user_uuid
  )
$$;

-- Create new policy using the security definer function
CREATE POLICY "Group members can view group membership" 
ON study_group_members 
FOR SELECT 
USING (
  -- Users can see their own membership records
  auth.uid() = user_id 
  OR 
  -- Users can see other members in groups where they are also members
  public.is_group_member(group_id, auth.uid())
);