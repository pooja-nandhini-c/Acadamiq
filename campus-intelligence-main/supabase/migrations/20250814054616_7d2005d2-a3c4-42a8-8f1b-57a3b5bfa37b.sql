-- Create user roles enum
CREATE TYPE public.app_role AS ENUM ('faculty', 'student', 'admin', 'dept_head');

-- Create user_roles table
CREATE TABLE public.user_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role public.app_role NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create profiles table for additional user information
CREATE TABLE public.profiles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    name text NOT NULL,
    email text NOT NULL,
    semester text,
    class_section text,
    department text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Add class_sections to courses table (semester already exists)
ALTER TABLE public.courses 
ADD COLUMN class_sections text[] DEFAULT '{}';

-- Create RLS policies for user_roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'dept_head'));

CREATE POLICY "Admins can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own profile"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Faculty and admins can view student profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (
  public.has_role(auth.uid(), 'faculty') OR 
  public.has_role(auth.uid(), 'admin') OR 
  public.has_role(auth.uid(), 'dept_head')
);

-- Update courses RLS policies for role-based access
DROP POLICY IF EXISTS "Students can view courses for their semester and class" ON public.courses;
DROP POLICY IF EXISTS "Courses are viewable by everyone" ON public.courses;

CREATE POLICY "Students can view courses for their semester and class"
ON public.courses
FOR SELECT
TO authenticated
USING (
  public.has_role(auth.uid(), 'student') AND
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE user_id = auth.uid() 
    AND semester = courses.semester 
    AND class_section = ANY(courses.class_sections)
  )
  OR
  public.has_role(auth.uid(), 'faculty') OR
  public.has_role(auth.uid(), 'admin') OR
  public.has_role(auth.uid(), 'dept_head')
);

-- Update assignments RLS policies
DROP POLICY IF EXISTS "Students can view assignments for their enrolled courses" ON public.assignments;
DROP POLICY IF EXISTS "Assignments are viewable by everyone" ON public.assignments;

CREATE POLICY "Students can view assignments for their enrolled courses"
ON public.assignments
FOR SELECT
TO authenticated
USING (
  public.has_role(auth.uid(), 'student') AND
  EXISTS (
    SELECT 1 FROM public.courses c
    JOIN public.profiles p ON p.user_id = auth.uid()
    WHERE c.id = assignments.course_id
    AND c.semester = p.semester
    AND p.class_section = ANY(c.class_sections)
  )
  OR
  public.has_role(auth.uid(), 'faculty') OR
  public.has_role(auth.uid(), 'admin') OR
  public.has_role(auth.uid(), 'dept_head')
);

-- Create trigger function for automatic timestamp updates
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();