import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Users, 
  ClipboardCheck, 
  Star,
  TrendingUp,
  Calendar,
  MessageSquare
} from "lucide-react";

export function FacultyDashboardOverview() {
  const stats = [
    { title: "Active Courses", value: "6", icon: BookOpen, color: "text-blue-600" },
    { title: "Total Students", value: "142", icon: Users, color: "text-green-600" },
    { title: "Pending Grading", value: "23", icon: ClipboardCheck, color: "text-orange-600" },
    { title: "Average Rating", value: "4.8", icon: Star, color: "text-yellow-600" },
  ];

  const courses = [
    { name: "Computer Science 101", students: 35, assignments: 12, avgGrade: "87%", progress: 87 },
    { name: "Data Structures", students: 28, assignments: 8, avgGrade: "82%", progress: 82 },
    { name: "Web Development", students: 42, assignments: 15, avgGrade: "91%", progress: 91 },
    { name: "Database Management", students: 37, assignments: 10, avgGrade: "85%", progress: 85 },
  ];

  const pendingAssignments = [
    { course: "Computer Science 101", assignment: "Final Project", submissions: 35, deadline: "Dec 20, 2024" },
    { course: "Web Development", assignment: "Portfolio Website", submissions: 28, deadline: "Dec 22, 2024" },
    { course: "Database Management", assignment: "Query Optimization", submissions: 15, deadline: "Dec 18, 2024" },
  ];

  const recentFeedback = [
    { student: "John Smith", course: "CS 101", rating: 5, comment: "Excellent teaching methodology..." },
    { student: "Sarah Johnson", course: "Web Dev", rating: 4, comment: "Very helpful and responsive..." },
    { student: "Mike Chen", course: "Database", rating: 5, comment: "Clear explanations and examples..." },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Faculty Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your teaching overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Course Overview */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Course Overview</CardTitle>
            <CardDescription>Your active courses and their performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.name} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <h4 className="font-medium">{course.name}</h4>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>{course.students} students</span>
                      <span>{course.assignments} assignments</span>
                      <span>Avg: {course.avgGrade}</span>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge variant="outline">{course.progress}% Complete</Badge>
                    <Progress value={course.progress} className="w-20" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Assignments */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Grading</CardTitle>
            <CardDescription>Assignments waiting for your review</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingAssignments.map((assignment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{assignment.assignment}</p>
                    <p className="text-xs text-muted-foreground">{assignment.course}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <Calendar className="h-3 w-3" />
                      {assignment.deadline}
                    </div>
                  </div>
                  <Badge variant="secondary">{assignment.submissions} submissions</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Feedback */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Student Feedback</CardTitle>
            <CardDescription>Latest reviews from your students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentFeedback.map((feedback, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{feedback.student}</p>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{feedback.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{feedback.course}</p>
                  <p className="text-sm">{feedback.comment}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button>
              <ClipboardCheck className="mr-2 h-4 w-4" />
              Grade Assignments
            </Button>
            <Button variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" />
              View All Feedback
            </Button>
            <Button variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              Analytics Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}