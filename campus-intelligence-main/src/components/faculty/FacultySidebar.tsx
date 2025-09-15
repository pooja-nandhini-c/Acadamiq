import { NavLink } from "react-router-dom";
import { 
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardCheck,
  MessageSquare,
  BarChart3,
  Calendar,
  FileText,
  Settings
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
    url: "/dashboard/faculty", 
    icon: LayoutDashboard 
  },
  { 
    title: "My Courses", 
    url: "/dashboard/faculty/courses", 
    icon: BookOpen 
  },
  { 
    title: "Students", 
    url: "/dashboard/faculty/students", 
    icon: Users 
  },
  { 
    title: "Assignments", 
    url: "/dashboard/faculty/assignments", 
    icon: ClipboardCheck 
  },
  { 
    title: "Study Materials", 
    url: "/dashboard/faculty/study-materials", 
    icon: FileText 
  },
  { 
    title: "Feedback Reports", 
    url: "/dashboard/faculty/feedback", 
    icon: MessageSquare 
  },
  { 
    title: "Analytics", 
    url: "/dashboard/faculty/analytics", 
    icon: BarChart3 
  },
  { 
    title: "Schedule", 
    url: "/dashboard/faculty/schedule", 
    icon: Calendar 
  },
  { 
    title: "Resources", 
    url: "/dashboard/faculty/resources", 
    icon: FileText 
  },
  { 
    title: "Settings", 
    url: "/dashboard/faculty/settings", 
    icon: Settings 
  },
];

export function FacultySidebar() {
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          {state === "expanded" && (
            <div>
              <h2 className="text-lg font-semibold text-foreground">AcademIQ</h2>
              <p className="text-xs text-muted-foreground">Faculty Portal</p>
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
                      end={item.url === "/dashboard/faculty"}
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