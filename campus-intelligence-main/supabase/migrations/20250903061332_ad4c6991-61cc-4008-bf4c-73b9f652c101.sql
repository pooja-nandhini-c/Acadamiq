-- Create storage buckets for study materials
INSERT INTO storage.buckets (id, name, public) VALUES ('study-materials', 'study-materials', true);

-- Create study_materials table
CREATE TABLE public.study_materials (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  course_id UUID NOT NULL,
  faculty_id UUID NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  file_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.study_materials ENABLE ROW LEVEL SECURITY;

-- Create policies for study materials
CREATE POLICY "Faculty can create study materials" 
ON public.study_materials 
FOR INSERT 
WITH CHECK (auth.uid() IN (
  SELECT users.id FROM auth.users 
  WHERE users.email::text IN (
    SELECT faculty.email FROM faculty 
    WHERE faculty.id = study_materials.faculty_id
  )
));

CREATE POLICY "Faculty can update their own study materials" 
ON public.study_materials 
FOR UPDATE 
USING (auth.uid() IN (
  SELECT users.id FROM auth.users 
  WHERE users.email::text IN (
    SELECT faculty.email FROM faculty 
    WHERE faculty.id = study_materials.faculty_id
  )
));

CREATE POLICY "Students can view study materials for their enrolled courses" 
ON public.study_materials 
FOR SELECT 
USING (
  (has_role(auth.uid(), 'student'::app_role) AND EXISTS (
    SELECT 1 FROM courses c JOIN profiles p ON p.user_id = auth.uid()
    WHERE c.id = study_materials.course_id 
    AND c.semester = p.semester 
    AND p.class_section = ANY(c.class_sections)
  )) 
  OR has_role(auth.uid(), 'faculty'::app_role) 
  OR has_role(auth.uid(), 'admin'::app_role) 
  OR has_role(auth.uid(), 'dept_head'::app_role)
);

-- Create storage policies for study materials
CREATE POLICY "Faculty can upload study materials" 
ON storage.objects 
FOR INSERT 
WITH CHECK (
  bucket_id = 'study-materials' AND 
  auth.uid() IS NOT NULL AND
  has_role(auth.uid(), 'faculty'::app_role)
);

CREATE POLICY "Study materials are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'study-materials');

CREATE POLICY "Faculty can update their study materials" 
ON storage.objects 
FOR UPDATE 
USING (
  bucket_id = 'study-materials' AND 
  auth.uid() IS NOT NULL AND
  has_role(auth.uid(), 'faculty'::app_role)
);

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_study_materials_updated_at
BEFORE UPDATE ON public.study_materials
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();