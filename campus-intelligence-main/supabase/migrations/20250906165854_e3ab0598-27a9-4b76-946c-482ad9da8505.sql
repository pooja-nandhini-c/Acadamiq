-- Drop existing policies for study_groups
DROP POLICY IF EXISTS "Students can view groups for their semester and branch" ON public.study_groups;
DROP POLICY IF EXISTS "Students can create groups" ON public.study_groups;

-- Create updated policies that work with the current semester/branch structure
CREATE POLICY "Students can create groups" 
ON public.study_groups 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'student'::app_role) 
  AND (auth.uid() = created_by)
);

CREATE POLICY "Students can view groups" 
ON public.study_groups 
FOR SELECT 
USING (
  has_role(auth.uid(), 'student'::app_role) 
  AND (
    EXISTS (
      SELECT 1 
      FROM profiles 
      WHERE profiles.user_id = auth.uid() 
      AND profiles.semester = study_groups.semester
    )
    OR EXISTS (
      SELECT 1 
      FROM study_group_members sgm 
      WHERE sgm.group_id = study_groups.id 
      AND sgm.user_id = auth.uid()
    )
  )
);