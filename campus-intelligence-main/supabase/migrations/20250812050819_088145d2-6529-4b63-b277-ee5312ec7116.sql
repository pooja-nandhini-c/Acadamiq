-- Create faculty table
CREATE TABLE public.faculty (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  department TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create feedback table
CREATE TABLE public.feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL,
  faculty_id UUID NOT NULL REFERENCES public.faculty(id),
  answers INTEGER[] NOT NULL, -- Array of integers 1-4 (Very Good=4, Good=3, Bad=2, Very Bad=1)
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

-- Faculty policies (public read, admin write)
CREATE POLICY "Faculty are viewable by everyone" 
ON public.faculty 
FOR SELECT 
USING (true);

CREATE POLICY "Only authenticated users can insert faculty" 
ON public.faculty 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

-- Feedback policies (students can insert their own, faculty can view their feedback)
CREATE POLICY "Students can submit feedback" 
ON public.feedback 
FOR INSERT 
WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Students can view their own feedback" 
ON public.feedback 
FOR SELECT 
USING (auth.uid() = student_id);

CREATE POLICY "Faculty can view feedback about them" 
ON public.feedback 
FOR SELECT 
USING (
  faculty_id IN (
    SELECT id FROM public.faculty WHERE email = (
      SELECT email FROM auth.users WHERE id = auth.uid()
    )
  )
);

-- Insert sample faculty data
INSERT INTO public.faculty (name, department, email) VALUES
('Dr. John Smith', 'Computer Science', 'john.smith@university.edu'),
('Prof. Sarah Johnson', 'Computer Science', 'sarah.johnson@university.edu'),
('Dr. Michael Brown', 'Mathematics', 'michael.brown@university.edu'),
('Prof. Emily Davis', 'Physics', 'emily.davis@university.edu'),
('Dr. Robert Wilson', 'Computer Science', 'robert.wilson@university.edu');