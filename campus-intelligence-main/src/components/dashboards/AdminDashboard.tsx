import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Building2, 
  Users, 
  Calendar, 
  FileText, 
  TrendingUp, 
  AlertCircle,
  Download,
  Settings,
  MapPin,
  Activity
} from "lucide-react";

const AdminDashboard = () => {
  const facilityStats = [
    { name: "Library", capacity: 200, occupied: 156, status: "high" },
    { name: "Computer Lab A", capacity: 30, occupied: 28, status: "full" },
    { name: "Computer Lab B", capacity: 30, occupied: 15, status: "medium" },
    { name: "Study Hall 1", capacity: 50, occupied: 32, status: "medium" },
    { name: "Study Hall 2", capacity: 50, occupied: 8, status: "low" }
  ];

  const upcomingEvents = [
    { id: 1, title: "Annual Tech Symposium", date: "2024-02-15", attendees: 250, status: "confirmed" },
    { id: 2, title: "Career Fair 2024", date: "2024-02-20", attendees: 180, status: "pending" },
    { id: 3, title: "Alumni Meetup", date: "2024-02-25", attendees: 75, status: "confirmed" },
    { id: 4, title: "Student Orientation", date: "2024-03-01", attendees: 300, status: "planning" }
  ];

  const systemAlerts = [
    { type: "warning", message: "Server maintenance scheduled for tonight", time: "2 hours ago" },
    { type: "info", message: "New enrollment batch processed successfully", time: "4 hours ago" },
    { type: "error", message: "Database backup failed - requires attention", time: "6 hours ago" }
  ];

  const departmentMetrics = [
    { name: "Computer Science", students: 450, faculty: 25, satisfaction: 87 },
    { name: "Engineering", students: 380, faculty: 22, satisfaction: 84 },
    { name: "Business", students: 290, faculty: 18, satisfaction: 79 },
    { name: "Arts & Science", students: 320, faculty: 20, satisfaction: 82 }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">University management and operational overview.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Reports
          </Button>
          <Button className="gap-2">
            <Settings className="w-4 h-4" />
            System Settings
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">1,440</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">85</p>
                <p className="text-sm text-muted-foreground">Faculty Members</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Active Events</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">83%</p>
                <p className="text-sm text-muted-foreground">System Health</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Facility Management */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Facility Status
            </CardTitle>
            <CardDescription>Real-time occupancy tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {facilityStats.map((facility, index) => {
              const occupancyRate = (facility.occupied / facility.capacity) * 100;
              const statusColor = 
                facility.status === "full" ? "text-destructive" :
                facility.status === "high" ? "text-warning" :
                facility.status === "medium" ? "text-primary" : "text-success";
              
              return (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium text-sm">{facility.name}</p>
                    <span className={`text-xs font-medium ${statusColor}`}>
                      {facility.occupied}/{facility.capacity}
                    </span>
                  </div>
                  <Progress value={occupancyRate} className="h-2" />
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Events Management */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Upcoming Events
            </CardTitle>
            <CardDescription>Event planning and management overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{event.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {event.date} • {event.attendees} expected attendees
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={
                    event.status === "confirmed" ? "default" :
                    event.status === "pending" ? "secondary" : "outline"
                  }>
                    {event.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Department Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Department Metrics
            </CardTitle>
            <CardDescription>Performance overview by department</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {departmentMetrics.map((dept, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium">{dept.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {dept.students} students • {dept.faculty} faculty
                    </p>
                  </div>
                  <Badge variant="outline">
                    {dept.satisfaction}% satisfaction
                  </Badge>
                </div>
                <Progress value={dept.satisfaction} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              System Alerts
            </CardTitle>
            <CardDescription>Recent system notifications and updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {systemAlerts.map((alert, index) => (
              <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  alert.type === "error" ? "bg-destructive" :
                  alert.type === "warning" ? "bg-warning" : "bg-primary"
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default AdminDashboard;
