-- Fix RLS policies to use profiles table instead of auth.users

-- Drop existing policies that reference auth.users
DROP POLICY IF EXISTS "Faculty can create courses" ON public.courses;
DROP POLICY IF EXISTS "Faculty can update their own courses" ON public.courses;
DROP POLICY IF EXISTS "Faculty can create assignments" ON public.assignments;
DROP POLICY IF EXISTS "Faculty can update their own assignments" ON public.assignments;
DROP POLICY IF EXISTS "Faculty can create study materials" ON public.study_materials;
DROP POLICY IF EXISTS "Faculty can update their own study materials" ON public.study_materials;
DROP POLICY IF EXISTS "Faculty can view submissions for their assignments" ON public.assignment_submissions;
DROP POLICY IF EXISTS "Faculty can grade submissions" ON public.assignment_submissions;

-- Create new policies using profiles table
CREATE POLICY "Faculty can create courses" 
ON public.courses 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  faculty_id IN (
    SELECT f.id 
    FROM faculty f 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can update their own courses" 
ON public.courses 
FOR UPDATE 
USING (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  faculty_id IN (
    SELECT f.id 
    FROM faculty f 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can create assignments" 
ON public.assignments 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  faculty_id IN (
    SELECT f.id 
    FROM faculty f 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can update their own assignments" 
ON public.assignments 
FOR UPDATE 
USING (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  faculty_id IN (
    SELECT f.id 
    FROM faculty f 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can create study materials" 
ON public.study_materials 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  faculty_id IN (
    SELECT f.id 
    FROM faculty f 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can update their own study materials" 
ON public.study_materials 
FOR UPDATE 
USING (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  faculty_id IN (
    SELECT f.id 
    FROM faculty f 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can view submissions for their assignments" 
ON public.assignment_submissions 
FOR SELECT 
USING (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  assignment_id IN (
    SELECT a.id 
    FROM assignments a 
    JOIN faculty f ON a.faculty_id = f.id 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);

CREATE POLICY "Faculty can grade submissions" 
ON public.assignment_submissions 
FOR UPDATE 
USING (
  has_role(auth.uid(), 'faculty'::app_role) AND 
  assignment_id IN (
    SELECT a.id 
    FROM assignments a 
    JOIN faculty f ON a.faculty_id = f.id 
    JOIN profiles p ON f.email = p.email 
    WHERE p.user_id = auth.uid()
  )
);