import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Download, 
  Search, 
  BookOpen, 
  Video, 
  Link, 
  Upload,
  Eye,
  Star,
  Filter,
  RefreshCw
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useUserRole } from "@/hooks/useUserRole";

interface StudyMaterial {
  id: string;
  title: string;
  description?: string;
  file_url: string;
  file_name: string;
  file_size?: number;
  file_type?: string;
  created_at: string;
  course: {
    name: string;
    code: string;
  };
}

interface Assignment {
  id: string;
  title: string;
  description?: string;
  due_date: string;
  points?: number;
  type: string;
  course: {
    name: string;
    code: string;
  };
}

export function StudentResources() {
  const [studyMaterials, setStudyMaterials] = useState<StudyMaterial[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const { profile } = useUserRole();

  useEffect(() => {
    if (profile) {
      fetchData();
    }
  }, [profile]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch study materials
      const { data: materialsData, error: materialsError } = await supabase
        .from('study_materials')
        .select(`
          *,
          course:courses(name, code)
        `)
        .order('created_at', { ascending: false });

      if (materialsError) throw materialsError;
      setStudyMaterials((materialsData as any) || []);

      // Fetch assignments
      const { data: assignmentsData, error: assignmentsError } = await supabase
        .from('assignments')
        .select(`
          *,
          course:courses(name, code)
        `)
        .order('created_at', { ascending: false });

      if (assignmentsError) throw assignmentsError;
      setAssignments((assignmentsData as any) || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch resources",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (fileUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown size';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const filteredMaterials = studyMaterials.filter(material =>
    material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.course?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.course?.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAssignments = assignments.filter(assignment =>
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.course?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.course?.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const courseResources = [
    {
      id: 1,
      title: "Advanced Algorithms Lecture Notes",
      course: "CS 401",
      type: "PDF",
      size: "2.4 MB",
      uploadDate: "2024-01-12",
      downloads: 156,
      rating: 4.8,
      tags: ["Lectures", "Notes", "Algorithms"]
    },
    {
      id: 2,
      title: "Database Design Tutorial Video",
      course: "CS 402",
      type: "Video",
      size: "245 MB",
      uploadDate: "2024-01-10",
      downloads: 89,
      rating: 4.6,
      tags: ["Tutorial", "Database", "Video"]
    },
    {
      id: 3,
      title: "Machine Learning Project Examples",
      course: "CS 501",
      type: "Archive",
      size: "12.8 MB",
      uploadDate: "2024-01-08",
      downloads: 234,
      rating: 4.9,
      tags: ["Projects", "Examples", "ML"]
    }
  ];

  const myUploads = [
    {
      id: 1,
      title: "SQL Query Cheat Sheet",
      course: "CS 402",
      type: "PDF",
      uploadDate: "2024-01-05",
      downloads: 45,
      status: "Published"
    },
    {
      id: 2,
      title: "Algorithm Complexity Notes",
      course: "CS 401",
      type: "Document",
      uploadDate: "2024-01-03",
      downloads: 23,
      status: "Under Review"
    }
  ];

  const recommendedResources = [
    {
      title: "Introduction to Database Systems",
      type: "Book",
      source: "Library",
      relevance: 95,
      description: "Comprehensive guide to database fundamentals"
    },
    {
      title: "Algorithms Visualization Tool",
      type: "Website",
      source: "External",
      relevance: 92,
      description: "Interactive algorithm visualization and learning"
    },
    {
      title: "Machine Learning Coursera Course",
      type: "Course",
      source: "Online",
      relevance: 88,
      description: "Stanford's machine learning course by Andrew Ng"
    }
  ];

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf':
      case 'document':
        return FileText;
      case 'video':
        return Video;
      case 'archive':
        return BookOpen;
      default:
        return FileText;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Learning Resources</h1>
          <p className="text-muted-foreground">Access course materials, assignments, and study resources.</p>
        </div>
        <Button variant="outline" onClick={fetchData} disabled={isLoading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Resource Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{studyMaterials.length}</p>
                <p className="text-sm text-muted-foreground">Study Materials</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">{assignments.length}</p>
                <p className="text-sm text-muted-foreground">Assignments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Upload className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">My Uploads</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Bookmarked</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search resources by title, course, or tags..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button variant="outline">
              Advanced Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resource Tabs */}
      <Tabs defaultValue="materials" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="materials">Study Materials</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-4">
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading study materials...</p>
            </div>
          ) : filteredMaterials.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No study materials found</p>
              <p className="text-sm text-muted-foreground mt-2">
                {searchTerm ? "Try adjusting your search terms" : "Check back later for new materials"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredMaterials.map((material) => (
                <Card key={material.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-3 rounded-lg bg-muted">
                          <FileText className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{material.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {material.course?.code} - {material.course?.name}
                          </p>
                          {material.description && (
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {material.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{formatFileSize(material.file_size)}</span>
                            <span>Uploaded: {new Date(material.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="gap-2"
                          onClick={() => window.open(material.file_url, '_blank')}
                        >
                          <Eye className="w-4 h-4" />
                          Preview
                        </Button>
                        <Button 
                          size="sm" 
                          className="gap-2"
                          onClick={() => handleDownload(material.file_url, material.file_name)}
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading assignments...</p>
            </div>
          ) : filteredAssignments.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No assignments found</p>
              <p className="text-sm text-muted-foreground mt-2">
                {searchTerm ? "Try adjusting your search terms" : "Check back later for new assignments"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredAssignments.map((assignment) => (
                <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-3 rounded-lg bg-muted">
                          <BookOpen className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{assignment.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {assignment.course?.code} - {assignment.course?.name}
                          </p>
                          {assignment.description && (
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {assignment.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <Badge variant="outline">{assignment.type}</Badge>
                            <span>{assignment.points || 100} points</span>
                            <span>Due: {new Date(assignment.due_date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button size="sm">
                          Submit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="bookmarks">
          <Card>
            <CardContent className="p-12 text-center">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No Bookmarks Yet</h3>
              <p className="text-muted-foreground mb-4">
                Start bookmarking resources to access them quickly later.
              </p>
              <Button>Browse Resources</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}