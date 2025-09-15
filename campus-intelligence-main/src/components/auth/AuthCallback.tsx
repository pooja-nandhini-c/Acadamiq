import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const AuthCallback = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // First, try to get session from URL hash
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Auth callback error:', error);
          toast({
            title: "Authentication Error",
            description: error.message,
            variant: "destructive"
          });
          navigate("/auth");
          return;
        }

        if (session?.user) {
          const { user } = session;
          console.log('User authenticated:', user);

          // Create or update profile
          const profileData = {
            user_id: user.id,
            email: user.email!,
            name: user.user_metadata?.name || '',
            department: user.user_metadata?.department || '',
            semester: user.user_metadata?.semester || '',
            class_section: user.user_metadata?.class_section || ''
          };

          const { error: profileError } = await supabase
            .from('profiles')
            .upsert(profileData);

          if (profileError) {
            console.error('Profile creation error:', profileError);
          }

          // Create or update user role
          const role = user.user_metadata?.role || 'student';
          const { error: roleError } = await supabase
            .from('user_roles')
            .upsert({
              user_id: user.id,
              role: role
            });

          if (roleError) {
            console.error('Role creation error:', roleError);
          }

          // Create faculty record if role is faculty
          if (role === 'faculty') {
            const { error: facultyError } = await supabase
              .from('faculty')
              .upsert({
                id: user.id,
                email: user.email!,
                name: user.user_metadata?.name || '',
                department: user.user_metadata?.department || 'Mathematics'
              });

            if (facultyError) {
              console.error('Faculty creation error:', facultyError);
            }
          }

          // Check if user needs to set password (magic link users)
          const { data: { user: currentUser } } = await supabase.auth.getUser();
          const isNewUser = !currentUser?.user_metadata?.password_set || currentUser?.user_metadata?.needs_password_setup;
          
          if (isNewUser) {
            // Redirect to password setup for new magic link users
            navigate('/auth/setup-password');
          } else {
            toast({
              title: "Login Successful",
              description: `Welcome to your ${role} dashboard!`
            });
            
            // Redirect to appropriate dashboard
            navigate(`/dashboard/${role}`);
          }
        } else {
          // No session found, redirect to auth
          console.log('No session found in callback');
          navigate("/auth");
        }
      } catch (error) {
        console.error('Unexpected error in auth callback:', error);
        navigate("/auth");
      }
    };

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session);
        
        if (event === 'SIGNED_IN' && session?.user) {
          const { user } = session;
          
          // Create or update profile
          const profileData = {
            user_id: user.id,
            email: user.email!,
            name: user.user_metadata?.name || '',
            department: user.user_metadata?.department || '',
            semester: user.user_metadata?.semester || '',
            class_section: user.user_metadata?.class_section || ''
          };

          await supabase.from('profiles').upsert(profileData);

          // Create or update user role
          const role = user.user_metadata?.role || 'student';
          await supabase.from('user_roles').upsert({
            user_id: user.id,
            role: role
          });

          // Create faculty record if role is faculty
          if (role === 'faculty') {
            await supabase.from('faculty').upsert({
              id: user.id,
              email: user.email!,
              name: user.user_metadata?.name || '',
              department: user.user_metadata?.department || 'Mathematics'
            });
          }

          // Check if user needs to set password (magic link users)
          const isNewUser = !user?.user_metadata?.password_set || user?.user_metadata?.needs_password_setup;
          
          if (isNewUser) {
            // Redirect to password setup for new magic link users
            navigate('/auth/setup-password');
          } else {
            toast({
              title: "Login Successful",
              description: `Welcome to your ${role} dashboard!`
            });
            
            // Redirect to appropriate dashboard
            navigate(`/dashboard/${role}`);
          }
        }
      }
    );

    handleAuthCallback();

    return () => subscription.unsubscribe();
  }, [navigate, toast]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground">Completing authentication...</p>
      </div>
    </div>
  );
};

export default AuthCallback;