import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Award,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export function StudentDashboardOverview() {
  const upcomingAssignments = [
    { id: 1, title: "Database Project", course: "CS 401", due: "2024-01-25", priority: "high" },
    { id: 2, title: "ML Algorithm Analysis", course: "CS 502", due: "2024-01-28", priority: "medium" },
    { id: 3, title: "Software Testing Report", course: "CS 403", due: "2024-02-02", priority: "low" }
  ];

  const recentGrades = [
    { course: "Advanced Algorithms", assignment: "Midterm Exam", grade: "A-", points: "89/100" },
    { course: "Database Systems", assignment: "Project Phase 1", grade: "B+", points: "87/100" },
    { course: "Software Engineering", assignment: "Design Document", grade: "A", points: "95/100" }
  ];

  const todaySchedule = [
    { time: "09:00 AM", course: "Advanced Algorithms", room: "CS-101", type: "Lecture" },
    { time: "02:00 PM", course: "Database Systems", room: "CS-Lab-2", type: "Lab" },
    { time: "04:00 PM", course: "Software Engineering", room: "CS-201", type: "Tutorial" }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome Back!</h1>
          <p className="text-muted-foreground">Here's your academic overview for today.</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">6</p>
                <p className="text-sm text-muted-foreground">Active Courses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">3.7</p>
                <p className="text-sm text-muted-foreground">GPA</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-sm text-muted-foreground">Attendance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Schedule
            </CardTitle>
            <CardDescription>Your classes for today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaySchedule.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.course}</h4>
                  <p className="text-xs text-muted-foreground">{item.room} • {item.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{item.time}</p>
                  <CheckCircle className="w-4 h-4 text-success ml-auto mt-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Upcoming Assignments
            </CardTitle>
            <CardDescription>Deadlines you need to track</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingAssignments.map((assignment) => (
              <div key={assignment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{assignment.title}</h4>
                  <p className="text-xs text-muted-foreground">{assignment.course} • Due: {assignment.due}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={
                      assignment.priority === "high" ? "destructive" :
                      assignment.priority === "medium" ? "default" : "secondary"
                    }
                  >
                    {assignment.priority}
                  </Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Grades */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recent Grades
          </CardTitle>
          <CardDescription>Your latest academic performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentGrades.map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{grade.course}</h4>
                  <p className="text-sm text-muted-foreground">{grade.assignment}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={
                        grade.grade.startsWith("A") ? "default" :
                        grade.grade.startsWith("B") ? "secondary" : "outline"
                      }
                    >
                      {grade.grade}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{grade.points}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}