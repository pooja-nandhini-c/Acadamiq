import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import MagicLinkAuth from "./components/auth/MagicLinkAuth";
import AuthCallback from "./components/auth/AuthCallback";
import PasswordSetup from "./components/auth/PasswordSetup";
import { RoleBasedRoute } from "./components/auth/RoleBasedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import AdminDashboard from "./components/dashboards/AdminDashboard";
import { StudentLayout } from "./components/student/StudentLayout";
import { FacultyLayout } from "./components/faculty/FacultyLayout";
import { StudentDashboardOverview } from "./components/student/pages/StudentDashboardOverview";
import { StudentCourses } from "./components/student/pages/StudentCourses";
import { StudentAttendance } from "./components/student/pages/StudentAttendance";
import { StudentAssignments } from "./components/student/pages/StudentAssignments";
import { StudentFeedback } from "./components/student/pages/StudentFeedback";
import { StudentStudyGroups } from "./components/student/pages/StudentStudyGroups";
import { StudentResources } from "./components/student/pages/StudentResources";
import { StudentAchievements } from "./components/student/pages/StudentAchievements";
import { StudentHelp } from "./components/student/pages/StudentHelp";
import { FacultyDashboardOverview } from "./components/faculty/pages/FacultyDashboardOverview";
import { FacultyCourses } from "./components/faculty/pages/FacultyCourses";
import { FacultyStudents } from "./components/faculty/pages/FacultyStudents";
import { FacultyAssignments } from "./components/faculty/pages/FacultyAssignments";
import { FacultyStudyMaterials } from "./components/faculty/pages/FacultyStudyMaterials";
import { FacultyFeedback } from "./components/faculty/pages/FacultyFeedback";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<MagicLinkAuth />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/magic" element={<MagicLinkAuth />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/auth/setup-password" element={<PasswordSetup />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="admin" element={
              <RoleBasedRoute allowedRoles={['admin', 'dept_head']}>
                <AdminDashboard />
              </RoleBasedRoute>
            } />
          </Route>
          <Route path="/dashboard/faculty" element={
            <RoleBasedRoute allowedRoles={['faculty']}>
              <FacultyLayout />
            </RoleBasedRoute>
          }>
            <Route index element={<FacultyDashboardOverview />} />
            <Route path="courses" element={<FacultyCourses />} />
            <Route path="students" element={<FacultyStudents />} />
            <Route path="assignments" element={<FacultyAssignments />} />
            <Route path="study-materials" element={<FacultyStudyMaterials />} />
            <Route path="feedback" element={<FacultyFeedback />} />
            <Route path="analytics" element={<div className="p-6"><h1>Analytics - Coming Soon</h1></div>} />
            <Route path="schedule" element={<div className="p-6"><h1>Schedule - Coming Soon</h1></div>} />
            <Route path="resources" element={<div className="p-6"><h1>Resources - Coming Soon</h1></div>} />
            <Route path="settings" element={<div className="p-6"><h1>Settings - Coming Soon</h1></div>} />
          </Route>
          <Route path="/dashboard/student" element={
            <RoleBasedRoute allowedRoles={['student']}>
              <StudentLayout />
            </RoleBasedRoute>
          }>
            <Route index element={<StudentDashboardOverview />} />
            <Route path="courses" element={<StudentCourses />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="feedback" element={<StudentFeedback />} />
            <Route path="study-groups" element={<StudentStudyGroups />} />
            <Route path="resources" element={<StudentResources />} />
            <Route path="achievements" element={<StudentAchievements />} />
            <Route path="help" element={<StudentHelp />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
