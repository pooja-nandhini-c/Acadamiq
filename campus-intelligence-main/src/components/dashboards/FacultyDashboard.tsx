import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  BookOpen, 
  FileCheck, 
  MessageCircle, 
  TrendingUp, 
  AlertTriangle,
  BarChart3,
  Clock
} from "lucide-react";

const FacultyDashboard = () => {
  const courses = [
    { id: 1, name: "Advanced Algorithms", students: 45, assignments: 3, avgGrade: "B+", completion: 78 },
    { id: 2, name: "Database Systems", students: 38, assignments: 5, avgGrade: "A-", completion: 85 },
    { id: 3, name: "Software Engineering", students: 52, assignments: 2, avgGrade: "B", completion: 65 }
  ];

  const pendingGrading = [
    { assignment: "Midterm Exam - Database Systems", submissions: 38, deadline: "2024-01-20" },
    { assignment: "Project Proposal - Software Engineering", submissions: 52, deadline: "2024-01-25" },
    { assignment: "Algorithm Analysis - Advanced Algorithms", submissions: 45, deadline: "2024-01-28" }
  ];

  const recentFeedback = [
    { student: "Sarah Johnson", course: "Database Systems", sentiment: "positive", rating: 4.2 },
    { student: "Mike Chen", course: "Advanced Algorithms", sentiment: "neutral", rating: 3.8 },
    { student: "Emily Davis", course: "Software Engineering", sentiment: "positive", rating: 4.7 },
    { student: "Alex Smith", course: "Database Systems", sentiment: "negative", rating: 2.3 }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Faculty Dashboard</h1>
          <p className="text-muted-foreground">Manage your courses and track student performance.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <BarChart3 className="w-4 h-4" />
            Analytics Report
          </Button>
          <Button className="gap-2">
            <MessageCircle className="w-4 h-4" />
            AI Feedback Summary
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Active Courses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">135</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <FileCheck className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Pending Grading</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">4.1</p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Courses Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Course Overview
            </CardTitle>
            <CardDescription>Performance metrics for your courses</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {courses.map((course) => (
              <div key={course.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{course.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {course.students} students • {course.assignments} assignments
                    </p>
                  </div>
                  <Badge variant="outline">{course.avgGrade}</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Course Progress</span>
                    <span>{course.completion}%</span>
                  </div>
                  <Progress value={course.completion} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pending Grading */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="w-5 h-5" />
              Pending Grading
            </CardTitle>
            <CardDescription>Assignments waiting for your review</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingGrading.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.assignment}</h4>
                  <p className="text-sm text-muted-foreground">
                    {item.submissions} submissions • Due: {item.deadline}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  <Button variant="outline" size="sm">Grade</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

      {/* Student Feedback Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Recent Student Feedback
          </CardTitle>
          <CardDescription>AI-powered sentiment analysis and insights</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentFeedback.map((feedback, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium">{feedback.student}</p>
                    <p className="text-sm text-muted-foreground">{feedback.course}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium">{feedback.rating}</span>
                      <span className="text-xs text-muted-foreground">/5.0</span>
                    </div>
                    <Badge 
                      variant={
                        feedback.sentiment === "positive" ? "default" :
                        feedback.sentiment === "negative" ? "destructive" : "secondary"
                      }
                      className="text-xs"
                    >
                      {feedback.sentiment}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-1">
                  <Progress 
                    value={feedback.rating * 20} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FacultyDashboard;