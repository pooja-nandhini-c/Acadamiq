-- Create study groups table
CREATE TABLE public.study_groups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  course_id UUID,
  semester TEXT NOT NULL,
  branch TEXT NOT NULL, -- IT or CS
  max_members INTEGER DEFAULT 20,
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create study group members table
CREATE TABLE public.study_group_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID NOT NULL REFERENCES public.study_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  role TEXT NOT NULL DEFAULT 'member', -- member, moderator, admin
  joined_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create study group messages table
CREATE TABLE public.study_group_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID NOT NULL REFERENCES public.study_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create study group files table
CREATE TABLE public.study_group_files (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID NOT NULL REFERENCES public.study_groups(id) ON DELETE CASCADE,
  uploaded_by UUID NOT NULL,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.study_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_group_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_group_files ENABLE ROW LEVEL SECURITY;

-- RLS Policies for study_groups
CREATE POLICY "Students can view groups for their semester and branch" 
ON public.study_groups 
FOR SELECT 
USING (
  has_role(auth.uid(), 'student'::app_role) AND 
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND semester = study_groups.semester 
    AND (
      (semester LIKE '%IT%' AND study_groups.branch = 'IT') OR
      (semester LIKE '%CS%' AND study_groups.branch = 'CS')
    )
  )
);

CREATE POLICY "Students can create groups" 
ON public.study_groups 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'student'::app_role) AND 
  auth.uid() = created_by
);

CREATE POLICY "Group creators can update their groups" 
ON public.study_groups 
FOR UPDATE 
USING (auth.uid() = created_by);

-- RLS Policies for study_group_members
CREATE POLICY "Group members can view group membership" 
ON public.study_group_members 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.study_group_members sgm 
    WHERE sgm.group_id = study_group_members.group_id 
    AND sgm.user_id = auth.uid()
  )
);

CREATE POLICY "Students can join groups" 
ON public.study_group_members 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'student'::app_role) AND 
  auth.uid() = user_id
);

CREATE POLICY "Members can leave groups" 
ON public.study_group_members 
FOR DELETE 
USING (auth.uid() = user_id);

-- RLS Policies for study_group_messages
CREATE POLICY "Group members can view messages" 
ON public.study_group_messages 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.study_group_members sgm 
    WHERE sgm.group_id = study_group_messages.group_id 
    AND sgm.user_id = auth.uid()
  )
);

CREATE POLICY "Group members can send messages" 
ON public.study_group_messages 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'student'::app_role) AND 
  auth.uid() = user_id AND
  EXISTS (
    SELECT 1 FROM public.study_group_members sgm 
    WHERE sgm.group_id = study_group_messages.group_id 
    AND sgm.user_id = auth.uid()
  )
);

-- RLS Policies for study_group_files
CREATE POLICY "Group members can view files" 
ON public.study_group_files 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.study_group_members sgm 
    WHERE sgm.group_id = study_group_files.group_id 
    AND sgm.user_id = auth.uid()
  )
);

CREATE POLICY "Group members can upload files" 
ON public.study_group_files 
FOR INSERT 
WITH CHECK (
  has_role(auth.uid(), 'student'::app_role) AND 
  auth.uid() = uploaded_by AND
  EXISTS (
    SELECT 1 FROM public.study_group_members sgm 
    WHERE sgm.group_id = study_group_files.group_id 
    AND sgm.user_id = auth.uid()
  )
);

-- Create storage bucket for study group files
INSERT INTO storage.buckets (id, name, public) VALUES ('study-group-files', 'study-group-files', true);

-- Storage policies for study group files
CREATE POLICY "Group members can view study group files" 
ON storage.objects 
FOR SELECT 
USING (
  bucket_id = 'study-group-files' AND
  EXISTS (
    SELECT 1 FROM public.study_group_files sgf
    JOIN public.study_group_members sgm ON sgf.group_id = sgm.group_id
    WHERE sgf.file_url LIKE '%' || storage.objects.name || '%'
    AND sgm.user_id = auth.uid()
  )
);

CREATE POLICY "Group members can upload study group files" 
ON storage.objects 
FOR INSERT 
WITH CHECK (
  bucket_id = 'study-group-files' AND
  has_role(auth.uid(), 'student'::app_role)
);

-- Create indexes for better performance
CREATE INDEX idx_study_group_members_group_id ON public.study_group_members(group_id);
CREATE INDEX idx_study_group_members_user_id ON public.study_group_members(user_id);
CREATE INDEX idx_study_group_messages_group_id ON public.study_group_messages(group_id);
CREATE INDEX idx_study_group_files_group_id ON public.study_group_files(group_id);

-- Add triggers for updated_at timestamps
CREATE TRIGGER update_study_groups_updated_at
BEFORE UPDATE ON public.study_groups
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();