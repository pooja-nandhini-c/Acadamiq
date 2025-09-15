import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, TrendingDown, TrendingUp, CheckCircle, XCircle } from "lucide-react";

export function StudentAttendance() {
  const attendanceData = [
    { course: "Advanced Algorithms", attended: 18, total: 20, percentage: 90, trend: "up" },
    { course: "Database Systems", attended: 16, total: 18, percentage: 89, trend: "up" },
    { course: "Software Engineering", attended: 14, total: 20, percentage: 70, trend: "down" },
    { course: "Machine Learning", attended: 15, total: 16, percentage: 94, trend: "up" },
    { course: "Computer Networks", attended: 12, total: 18, percentage: 67, trend: "down" }
  ];

  const recentAttendance = [
    { date: "2024-01-15", course: "Advanced Algorithms", status: "present", time: "09:00 AM" },
    { date: "2024-01-15", course: "Database Systems", status: "present", time: "02:00 PM" },
    { date: "2024-01-14", course: "Software Engineering", status: "absent", time: "11:00 AM" },
    { date: "2024-01-14", course: "Machine Learning", status: "present", time: "03:00 PM" },
    { date: "2024-01-13", course: "Computer Networks", status: "absent", time: "10:00 AM" }
  ];

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 85) return "text-success";
    if (percentage >= 75) return "text-warning";
    return "text-destructive";
  };

  const getAttendanceBadge = (percentage: number) => {
    if (percentage >= 85) return "default";
    if (percentage >= 75) return "secondary";
    return "destructive";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Attendance Tracking</h1>
          <p className="text-muted-foreground">Monitor your class attendance and stay on track.</p>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">75</p>
                <p className="text-sm text-muted-foreground">Classes Attended</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold">17</p>
                <p className="text-sm text-muted-foreground">Classes Missed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">82%</p>
                <p className="text-sm text-muted-foreground">Overall Attendance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course-wise Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Course-wise Attendance
            </CardTitle>
            <CardDescription>Attendance breakdown by subject</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {attendanceData.map((course, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium text-sm">{course.course}</h4>
                    <p className="text-xs text-muted-foreground">
                      {course.attended}/{course.total} classes
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {course.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                    <Badge variant={getAttendanceBadge(course.percentage)}>
                      {course.percentage}%
                    </Badge>
                  </div>
                </div>
                <Progress value={course.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Attendance
            </CardTitle>
            <CardDescription>Your attendance history for the past week</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAttendance.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {record.status === "present" ? (
                    <CheckCircle className="w-4 h-4 text-success" />
                  ) : (
                    <XCircle className="w-4 h-4 text-destructive" />
                  )}
                  <div>
                    <h4 className="font-medium text-sm">{record.course}</h4>
                    <p className="text-xs text-muted-foreground">
                      {record.date} • {record.time}
                    </p>
                  </div>
                </div>
                <Badge 
                  variant={record.status === "present" ? "default" : "destructive"}
                >
                  {record.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Attendance Warnings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-warning">
            <XCircle className="w-5 h-5" />
            Attendance Alerts
          </CardTitle>
          <CardDescription>Courses where your attendance needs attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {attendanceData
              .filter(course => course.percentage < 75)
              .map((course, index) => (
                <div key={index} className="p-4 border border-warning/50 bg-warning/5 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-warning">{course.course}</h4>
                      <p className="text-sm text-muted-foreground">
                        Current attendance: {course.percentage}% (Minimum required: 75%)
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        You need to attend the next {Math.ceil((75 * course.total - course.attended * 100) / 25)} classes to reach minimum requirement.
                      </p>
                    </div>
                    <Badge variant="outline" className="border-warning text-warning">
                      Action Required
                    </Badge>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}