import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { StudentFeedbackForm } from "@/components/student/StudentFeedbackForm";
import { 
  Calendar, 
  BookOpen, 
  FileText, 
  Clock, 
  TrendingUp, 
  Award,
  Brain,
  Target
} from "lucide-react";

const StudentDashboard = () => {
  const upcomingAssignments = [
    { id: 1, title: "Data Structures Project", course: "CS-201", dueDate: "2024-01-15", priority: "high" },
    { id: 2, title: "Literature Essay", course: "ENG-101", dueDate: "2024-01-18", priority: "medium" },
    { id: 3, title: "Physics Lab Report", course: "PHY-301", dueDate: "2024-01-22", priority: "low" }
  ];

  const todaysClasses = [
    { time: "09:00", subject: "Advanced Algorithms", room: "CS-Lab 1", professor: "Dr. Smith" },
    { time: "11:00", subject: "Database Systems", room: "Room 205", professor: "Prof. Johnson" },
    { time: "14:00", subject: "Software Engineering", room: "Room 301", professor: "Dr. Brown" }
  ];

  const achievements = [
    { title: "Perfect Attendance", icon: Award, earned: true },
    { title: "Early Submitter", icon: Clock, earned: true },
    { title: "Top Performer", icon: TrendingUp, earned: false },
    { title: "Study Streak", icon: Brain, earned: true }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your academic overview.</p>
        </div>
        <Button className="gap-2">
          <Target className="w-4 h-4" />
          AI Study Planner
        </Button>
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
              <FileText className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Pending Assignments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-sm text-muted-foreground">Average Grade</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-sm text-muted-foreground">Attendance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Schedule */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Classes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysClasses.map((class_item, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-muted">
                <div className="text-primary font-semibold">{class_item.time}</div>
                <div className="flex-1">
                  <p className="font-medium">{class_item.subject}</p>
                  <p className="text-sm text-muted-foreground">{class_item.room} • {class_item.professor}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Assignments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Upcoming Assignments
            </CardTitle>
            <CardDescription>
              AI-powered deadline management and priority scoring
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAssignments.map((assignment) => (
              <div key={assignment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{assignment.title}</h4>
                  <p className="text-sm text-muted-foreground">{assignment.course} • Due: {assignment.dueDate}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={
                    assignment.priority === "high" ? "destructive" :
                    assignment.priority === "medium" ? "default" : "secondary"
                  }>
                    {assignment.priority}
                  </Badge>
                  <Button variant="outline" size="sm">
                    Get AI Help
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Course Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Course Progress</CardTitle>
            <CardDescription>Track your academic performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { course: "Data Structures", progress: 75, grade: "A-" },
              { course: "Database Systems", progress: 60, grade: "B+" },
              { course: "Software Engineering", progress: 85, grade: "A" }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{item.course}</span>
                  <span className="text-sm text-muted-foreground">Current: {item.grade}</span>
                </div>
                <Progress value={item.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Achievements
            </CardTitle>
            <CardDescription>Your academic milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={index}
                    className={`flex flex-col items-center p-3 rounded-lg text-center ${
                      achievement.earned 
                        ? "bg-primary/10 text-primary border border-primary/20" 
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <IconComponent className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">{achievement.title}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Feedback Section */}
      <StudentFeedbackForm />
    </div>
  );
};

export default StudentDashboard;