import { NavLink } from "react-router-dom";
import { 
  GraduationCap,
  LayoutDashboard,
  Calendar,
  MessageSquare,
  BookOpen,
  ClipboardCheck,
  Users,
  FileText,
  Trophy,
  HelpCircle
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { 
    title: "Dashboard", 
    url: "/dashboard/student", 
    icon: LayoutDashboard 
  },
  { 
    title: "Courses", 
    url: "/dashboard/student/courses", 
    icon: BookOpen 
  },
  { 
    title: "Attendance", 
    url: "/dashboard/student/attendance", 
    icon: Calendar 
  },
  { 
    title: "Assignments", 
    url: "/dashboard/student/assignments", 
    icon: ClipboardCheck 
  },
  { 
    title: "Feedback", 
    url: "/dashboard/student/feedback", 
    icon: MessageSquare 
  },
  { 
    title: "Study Groups", 
    url: "/dashboard/student/study-groups", 
    icon: Users 
  },
  { 
    title: "Resources", 
    url: "/dashboard/student/resources", 
    icon: FileText 
  },
  { 
    title: "Achievements", 
    url: "/dashboard/student/achievements", 
    icon: Trophy 
  },
  { 
    title: "Help & Support", 
    url: "/dashboard/student/help", 
    icon: HelpCircle 
  },
];

export function StudentSidebar() {
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          {state === "expanded" && (
            <div>
              <h2 className="text-lg font-semibold text-foreground">AcademIQ</h2>
              <p className="text-xs text-muted-foreground">Student Portal</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard/student"}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                          isActive 
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
                            : "text-sidebar-foreground"
                        }`
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      {state === "expanded" && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}