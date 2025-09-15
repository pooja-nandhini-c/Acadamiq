-- Fix missing RLS on ml_results table
ALTER TABLE public.ml_results ENABLE ROW LEVEL SECURITY;

-- Create policies for ml_results
CREATE POLICY "Admin can manage ml_results" 
ON public.ml_results 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));