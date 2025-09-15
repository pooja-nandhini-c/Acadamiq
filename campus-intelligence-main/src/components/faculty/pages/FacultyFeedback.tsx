import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { 
  MessageSquare, 
  Star,
  TrendingUp,
  Download,
  Filter,
  BarChart3,
  RefreshCw
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface FeedbackAnalysis {
  summary: string;
  distribution: {
    veryGood: number;
    good: number;
    bad: number;
    veryBad: number;
  };
  totalResponses: number;
  averageRating: number;
}

interface Faculty {
  id: string;
  name: string;
  department: string;
}

export function FacultyFeedback() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [selectedFaculty, setSelectedFaculty] = useState<string>("");
  const [feedbackAnalysis, setFeedbackAnalysis] = useState<FeedbackAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Get current user
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user?.email) {
        // Find faculty member by email
        fetchFacultyAndSetCurrent(user.email);
      }
    });

    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    const { data, error } = await supabase
      .from('faculty')
      .select('id, name, department')
      .order('name');

    if (error) {
      console.error('Error fetching faculty:', error);
    } else {
      setFaculty(data || []);
    }
  };

  const fetchFacultyAndSetCurrent = async (email: string) => {
    const { data, error } = await supabase
      .from('faculty')
      .select('id, name, department')
      .eq('email', email)
      .single();

    if (data) {
      setSelectedFaculty(data.id);
      await analyzeFeedback(data.id);
    }
  };

  const analyzeFeedback = async (facultyId: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-feedback', {
        body: { faculty_id: facultyId }
      });

      if (error) {
        console.error('Error analyzing feedback:', error);
        toast({
          title: "Error",
          description: "Failed to analyze feedback data",
          variant: "destructive",
        });
      } else {
        setFeedbackAnalysis(data);
      }
    } catch (error) {
      console.error('Error calling analyze-feedback function:', error);
      toast({
        title: "Error",
        description: "Failed to load feedback analysis",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefreshAnalysis = () => {
    if (selectedFaculty) {
      analyzeFeedback(selectedFaculty);
    }
  };

  const pieChartData = feedbackAnalysis ? [
    { name: 'Very Good', value: feedbackAnalysis.distribution.veryGood, fill: '#10B981' },
    { name: 'Good', value: feedbackAnalysis.distribution.good, fill: '#3B82F6' },
    { name: 'Bad', value: feedbackAnalysis.distribution.bad, fill: '#F59E0B' },
    { name: 'Very Bad', value: feedbackAnalysis.distribution.veryBad, fill: '#EF4444' }
  ] : [];

  const feedbackSummary = {
    totalResponses: feedbackAnalysis?.totalResponses || 0,
    averageRating: feedbackAnalysis?.averageRating || 0,
    responseRate: 0, // This would need to be calculated based on total students
    lastUpdated: new Date().toLocaleDateString()
  };

  const coursesFeedback = [
    {
      course: "CS101 - Computer Science",
      students: 35,
      responses: 32,
      rating: 4.8,
      summary: "Overall positive performance with high student satisfaction. Teaching clarity and course content highly appreciated.",
      sentiment: "Positive",
      lastFeedback: "2024-12-08"
    },
    {
      course: "CS201 - Data Structures",
      students: 28,
      responses: 25,
      rating: 4.5,
      summary: "Strong technical content delivery. Some students suggested more practical examples for complex topics.",
      sentiment: "Positive",
      lastFeedback: "2024-12-07"
    },
    {
      course: "CS301 - Web Development",
      students: 42,
      responses: 38,
      rating: 4.7,
      summary: "Excellent hands-on approach. Students appreciate the real-world project implementations and industry insights.",
      sentiment: "Very Positive",
      lastFeedback: "2024-12-09"
    },
    {
      course: "CS302 - Database Management",
      students: 37,
      responses: 33,
      rating: 4.4,
      summary: "Good theoretical foundation. Mixed feedback on pacing; some students find assignments challenging.",
      sentiment: "Mixed",
      lastFeedback: "2024-12-06"
    }
  ];

  const recentFeedback = [
    {
      id: 1,
      student: "Anonymous",
      course: "CS301",
      rating: 5,
      comment: "Professor explains complex concepts very clearly. The hands-on projects really help understand the material better.",
      date: "2024-12-09",
      sentiment: "Positive"
    },
    {
      id: 2,
      student: "Anonymous",
      course: "CS201",
      rating: 4,
      comment: "Great course content but could use more examples for the advanced algorithms section.",
      date: "2024-12-08",
      sentiment: "Constructive"
    },
    {
      id: 3,
      student: "Anonymous",
      course: "CS101",
      rating: 5,
      comment: "Excellent teaching style. Makes programming concepts easy to understand for beginners.",
      date: "2024-12-08",
      sentiment: "Positive"
    }
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Very Positive":
        return "bg-green-100 text-green-800";
      case "Positive":
        return "bg-blue-100 text-blue-800";
      case "Mixed":
        return "bg-yellow-100 text-yellow-800";
      case "Constructive":
        return "bg-orange-100 text-orange-800";
      case "Negative":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Feedback Reports</h1>
          <p className="text-muted-foreground">View and analyze student feedback across your courses</p>
        </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleRefreshAnalysis} disabled={isLoading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Analyzing...' : 'Refresh Analysis'}
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
            <MessageSquare className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feedbackSummary.totalResponses}</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feedbackSummary.averageRating}</div>
            <div className="flex mt-1">
              {getRatingStars(feedbackSummary.averageRating)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feedbackSummary.responseRate}%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Analysis</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {feedbackAnalysis ? 'Available' : 'No Data'}
            </div>
            <p className="text-xs text-muted-foreground">
              {feedbackAnalysis ? 'ML-generated insights' : 'Submit feedback to view'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feedback Analysis */}
      {feedbackAnalysis && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Feedback Distribution</CardTitle>
              <CardDescription>Visual breakdown of student ratings</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Analysis Summary</CardTitle>
              <CardDescription>Machine learning insights from student feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-md">
                  <p className="text-sm font-medium mb-2">Summary:</p>
                  <p className="text-sm text-muted-foreground">{feedbackAnalysis.summary}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Total Responses:</span>
                    <p className="text-muted-foreground">{feedbackAnalysis.totalResponses}</p>
                  </div>
                  <div>
                    <span className="font-medium">Average Rating:</span>
                    <p className="text-muted-foreground">{feedbackAnalysis.averageRating.toFixed(1)}/4.0</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-sm font-medium">Rating Breakdown:</span>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>Very Good:</span>
                      <span>{feedbackAnalysis.distribution.veryGood}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Good:</span>
                      <span>{feedbackAnalysis.distribution.good}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bad:</span>
                      <span>{feedbackAnalysis.distribution.bad}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Very Bad:</span>
                      <span>{feedbackAnalysis.distribution.veryBad}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {!feedbackAnalysis && !isLoading && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">
              No feedback data available. Once students submit feedback, AI analysis will be displayed here.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Recent Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Feedback</CardTitle>
          <CardDescription>Latest student comments and ratings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentFeedback.map((feedback) => (
              <div key={feedback.id} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{feedback.student}</span>
                    <Badge variant="secondary" className="text-xs">
                      {feedback.course}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {getRatingStars(feedback.rating)}
                    </div>
                    <Badge className={getSentimentColor(feedback.sentiment)}>
                      {feedback.sentiment}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{feedback.comment}</p>
                <p className="text-xs text-muted-foreground">{feedback.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}