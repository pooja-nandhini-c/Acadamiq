-- Create courses table
CREATE TABLE public.courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  description TEXT,
  faculty_id UUID NOT NULL REFERENCES public.faculty(id),
  semester TEXT NOT NULL,
  year INTEGER NOT NULL
);

-- Create assignments table
CREATE TABLE public.assignments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  title TEXT NOT NULL,
  description TEXT,
  course_id UUID NOT NULL REFERENCES public.courses(id),
  faculty_id UUID NOT NULL REFERENCES public.faculty(id),
  due_date TIMESTAMP WITH TIME ZONE NOT NULL,
  points INTEGER DEFAULT 100,
  type TEXT NOT NULL,
  instructions TEXT,
  is_active BOOLEAN DEFAULT true
);

-- Create assignment submissions table
CREATE TABLE public.assignment_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  assignment_id UUID NOT NULL REFERENCES public.assignments(id),
  student_id UUID NOT NULL,
  submission_text TEXT,
  file_url TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  grade INTEGER,
  feedback TEXT,
  graded_at TIMESTAMP WITH TIME ZONE,
  graded_by UUID REFERENCES public.faculty(id)
);

-- Enable RLS
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for courses
CREATE POLICY "Courses are viewable by everyone" 
ON public.courses 
FOR SELECT 
USING (true);

CREATE POLICY "Faculty can create courses" 
ON public.courses 
FOR INSERT 
WITH CHECK (auth.uid() IN (
  SELECT id::uuid FROM auth.users 
  WHERE email IN (SELECT email FROM public.faculty WHERE id = faculty_id)
));

CREATE POLICY "Faculty can update their own courses" 
ON public.courses 
FOR UPDATE 
USING (auth.uid() IN (
  SELECT id::uuid FROM auth.users 
  WHERE email IN (SELECT email FROM public.faculty WHERE id = faculty_id)
));

-- RLS Policies for assignments
CREATE POLICY "Assignments are viewable by everyone" 
ON public.assignments 
FOR SELECT 
USING (true);

CREATE POLICY "Faculty can create assignments" 
ON public.assignments 
FOR INSERT 
WITH CHECK (auth.uid() IN (
  SELECT id::uuid FROM auth.users 
  WHERE email IN (SELECT email FROM public.faculty WHERE id = faculty_id)
));

CREATE POLICY "Faculty can update their own assignments" 
ON public.assignments 
FOR UPDATE 
USING (auth.uid() IN (
  SELECT id::uuid FROM auth.users 
  WHERE email IN (SELECT email FROM public.faculty WHERE id = faculty_id)
));

-- RLS Policies for assignment submissions
CREATE POLICY "Students can view their own submissions" 
ON public.assignment_submissions 
FOR SELECT 
USING (auth.uid() = student_id);

CREATE POLICY "Faculty can view submissions for their assignments" 
ON public.assignment_submissions 
FOR SELECT 
USING (auth.uid() IN (
  SELECT id::uuid FROM auth.users 
  WHERE email IN (
    SELECT f.email FROM public.faculty f
    JOIN public.assignments a ON a.faculty_id = f.id
    WHERE a.id = assignment_id
  )
));

CREATE POLICY "Students can submit assignments" 
ON public.assignment_submissions 
FOR INSERT 
WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Students can update their own submissions" 
ON public.assignment_submissions 
FOR UPDATE 
USING (auth.uid() = student_id AND grade IS NULL);

CREATE POLICY "Faculty can grade submissions" 
ON public.assignment_submissions 
FOR UPDATE 
USING (auth.uid() IN (
  SELECT id::uuid FROM auth.users 
  WHERE email IN (
    SELECT f.email FROM public.faculty f
    JOIN public.assignments a ON a.faculty_id = f.id
    WHERE a.id = assignment_id
  )
));

-- Insert sample data
INSERT INTO public.courses (name, code, description, faculty_id, semester, year) 
SELECT 
  'Computer Science Fundamentals', 'CS101', 'Introduction to programming and computer science concepts', 
  f.id, 'Fall', 2024
FROM public.faculty f 
WHERE f.name = 'Dr. John Smith'
LIMIT 1;

INSERT INTO public.courses (name, code, description, faculty_id, semester, year) 
SELECT 
  'Data Structures and Algorithms', 'CS201', 'Advanced data structures and algorithm analysis', 
  f.id, 'Fall', 2024
FROM public.faculty f 
WHERE f.name = 'Dr. Sarah Johnson'
LIMIT 1;

INSERT INTO public.courses (name, code, description, faculty_id, semester, year) 
SELECT 
  'Web Development', 'CS301', 'Modern web development with React and Node.js', 
  f.id, 'Fall', 2024
FROM public.faculty f 
WHERE f.name = 'Dr. Michael Brown'
LIMIT 1;

-- Insert sample assignments
INSERT INTO public.assignments (title, description, course_id, faculty_id, due_date, points, type, instructions) 
SELECT 
  'Database Schema Design', 
  'Design and implement a comprehensive database schema for an e-commerce application.',
  c.id,
  c.faculty_id,
  '2024-01-25 23:59:00+00',
  100,
  'Project',
  'Create an ER diagram and implement the schema using PostgreSQL.'
FROM public.courses c 
WHERE c.code = 'CS301'
LIMIT 1;

INSERT INTO public.assignments (title, description, course_id, faculty_id, due_date, points, type, instructions) 
SELECT 
  'Algorithm Complexity Analysis', 
  'Analyze the time and space complexity of various sorting algorithms.',
  c.id,
  c.faculty_id,
  '2024-01-28 23:59:00+00',
  50,
  'Report',
  'Write a detailed report comparing bubble sort, merge sort, and quick sort.'
FROM public.courses c 
WHERE c.code = 'CS201'
LIMIT 1;

INSERT INTO public.assignments (title, description, course_id, faculty_id, due_date, points, type, instructions) 
SELECT 
  'Programming Fundamentals Quiz', 
  'Basic programming concepts and syntax.',
  c.id,
  c.faculty_id,
  '2024-02-05 23:59:00+00',
  25,
  'Quiz',
  'Complete the online quiz covering variables, loops, and functions.'
FROM public.courses c 
WHERE c.code = 'CS101'
LIMIT 1;