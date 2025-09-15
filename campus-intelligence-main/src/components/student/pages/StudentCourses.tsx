import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Users, 
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useUserRole } from "@/hooks/useUserRole";

interface StudentCourse {
  id: string;
  name: string;
  code: string;
  semester: string;
  class_sections: string[];
  description?: string;
  faculty?: {
    name: string;
  };
  assignments?: {
    id: string;
    title: string;
    due_date: string;
  }[];
}

export function StudentCourses() {
  const [enrolledCourses, setEnrolledCourses] = useState<StudentCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { profile } = useUserRole();

  useEffect(() => {
    if (profile) {
      fetchEnrolledCourses();
    }
  }, [profile]);

  const fetchEnrolledCourses = async () => {
    setIsLoading(true);
    try {
      if (!profile?.semester || !profile?.class_section) {
        console.log('Profile missing semester or class_section:', profile);
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('courses')
        .select(`
          *,
          faculty:faculty(name),
          assignments:assignments(id, title, due_date)
        `)
        .eq('semester', profile.semester)
        .contains('class_sections', [profile.class_section])
        .order('name');

      if (error) throw error;
      
      setEnrolledCourses(data || []);
      console.log('Fetched courses:', data?.length || 0);
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast({
        title: "Error",
        description: "Failed to fetch courses",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const totalAssignments = enrolledCourses.reduce((sum, course) => 
    sum + (course.assignments?.length || 0), 0
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-muted-foreground">
            {profile?.semester} - {profile?.class_section} | Track your academic progress
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchEnrolledCourses} disabled={isLoading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button>
            <BookOpen className="mr-2 h-4 w-4" />
            Course Catalog
          </Button>
        </div>
      </div>

      {/* Course Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{enrolledCourses.length}</div>
            <p className="text-xs text-muted-foreground">Currently enrolled</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
            <BookOpen className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAssignments}</div>
            <p className="text-xs text-muted-foreground">Across all courses</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{enrolledCourses.length}</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Section</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{profile?.class_section || 'N/A'}</div>
            <p className="text-xs text-muted-foreground">Class section</p>
          </CardContent>
        </Card>
      </div>

      {/* Enrolled Courses */}
      <Card>
        <CardHeader>
          <CardTitle>Enrolled Courses</CardTitle>
          <CardDescription>Your courses for {profile?.semester}</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading courses...</p>
            </div>
          ) : enrolledCourses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No courses found for your semester ({profile?.semester}) and section ({profile?.class_section}).
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Contact your advisor if enrolled course not visible here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{course.name}</CardTitle>
                        <CardDescription>
                          {course.code} • {course.faculty?.name || 'TBA'}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary">{course.semester}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {course.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {course.description}
                        </p>
                      )}
                      
                      <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {course.assignments?.length || 0} assignments
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {course.class_sections?.join(', ')}
                        </span>
                      </div>
                      
                      <Button variant="outline" size="sm" className="w-full">
                        View Course Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Course Overview */}
      {enrolledCourses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Course Overview</CardTitle>
            <CardDescription>Summary of your enrolled courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <BookOpen className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{course.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {course.code} • Instructor: {course.faculty?.name || 'TBA'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline">
                      {course.assignments?.length || 0} assignments
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      Sections: {course.class_sections?.join(', ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}