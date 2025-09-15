import { useUserRole } from "@/hooks/useUserRole";
import { Navigate } from "react-router-dom";
import StudentDashboard from "@/components/dashboards/StudentDashboard";
import FacultyDashboard from "@/components/dashboards/FacultyDashboard";
import AdminDashboard from "@/components/dashboards/AdminDashboard";
import { Loader2 } from "lucide-react";

export function RoleDashboard() {
  const { user, role, loading } = useUserRole();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!role) {
    return <Navigate to="/setup-profile" replace />;
  }

  switch (role) {
    case 'student':
      return <StudentDashboard />;
    case 'faculty':
      return <FacultyDashboard />;
    case 'admin':
    case 'dept_head':
      return <AdminDashboard />;
    default:
      return <Navigate to="/" replace />;
  }
}