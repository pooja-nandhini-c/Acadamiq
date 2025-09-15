import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search, 
  Filter,
  Mail,
  Phone,
  User,
  BookOpen
} from "lucide-react";

export function FacultyStudents() {
  const students = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@university.edu",
      phone: "+1 (555) 123-4567",
      enrolledCourses: ["CS101", "CS201"],
      gpa: 3.8,
      status: "Active",
      semester: "Fall 2024"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.johnson@university.edu",
      phone: "+1 (555) 234-5678",
      enrolledCourses: ["CS301", "CS302"],
      gpa: 3.9,
      status: "Active",
      semester: "Fall 2024"
    },
    {
      id: 3,
      name: "Mike Chen",
      email: "mike.chen@university.edu",
      phone: "+1 (555) 345-6789",
      enrolledCourses: ["CS101", "CS301"],
      gpa: 3.7,
      status: "Active",
      semester: "Fall 2024"
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.davis@university.edu",
      phone: "+1 (555) 456-7890",
      enrolledCourses: ["CS201", "CS302"],
      gpa: 4.0,
      status: "Active",
      semester: "Fall 2024"
    },
    {
      id: 5,
      name: "Alex Rodriguez",
      email: "alex.rodriguez@university.edu",
      phone: "+1 (555) 567-8901",
      enrolledCourses: ["CS101"],
      gpa: 3.5,
      status: "Active",
      semester: "Fall 2024"
    },
    {
      id: 6,
      name: "Lisa Wang",
      email: "lisa.wang@university.edu",
      phone: "+1 (555) 678-9012",
      enrolledCourses: ["CS301", "CS302"],
      gpa: 3.9,
      status: "Active",
      semester: "Fall 2024"
    }
  ];

  const getGpaColor = (gpa: number) => {
    if (gpa >= 3.8) return "text-green-600 bg-green-50";
    if (gpa >= 3.5) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Students</h1>
          <p className="text-muted-foreground">Manage and track your students' progress</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search students..." className="pl-8" />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Student Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <User className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-muted-foreground">Across all courses</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <User className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">138</div>
            <p className="text-xs text-muted-foreground">97% active rate</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average GPA</CardTitle>
            <BookOpen className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.7</div>
            <p className="text-xs text-muted-foreground">+0.1 from last semester</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Performers</CardTitle>
            <BookOpen className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">GPA ≥ 3.8</p>
          </CardContent>
        </Card>
      </div>

      {/* Students List */}
      <Card>
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>View and manage student information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {students.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="space-y-1">
                    <h4 className="font-medium">{student.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {student.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {student.phone}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {student.enrolledCourses.map((course) => (
                        <Badge key={course} variant="secondary" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <Badge className={getGpaColor(student.gpa)}>
                    GPA: {student.gpa}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4" />
                    </Button>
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