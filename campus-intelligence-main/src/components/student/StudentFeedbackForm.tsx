import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Star, Send, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeedbackFormData {
  staffName: string;
  course: string;
  ratings: { [key: string]: number };
  additionalComments: string;
}

const predefinedQuestions = [
  {
    id: "teaching_quality",
    question: "How would you rate the teaching quality of this instructor?"
  },
  {
    id: "course_content",
    question: "How relevant and well-structured is the course content?"
  },
  {
    id: "communication",
    question: "How effective is the instructor's communication?"
  },
  {
    id: "availability",
    question: "How available and helpful is the instructor during office hours?"
  },
  {
    id: "assignments",
    question: "How appropriate are the assignments and assessments?"
  },
  {
    id: "learning_environment",
    question: "How conducive is the learning environment created by the instructor?"
  }
];

const staffMembers = [
  "Dr. Sarah Johnson",
  "Prof. Michael Chen", 
  "Dr. James Wilson",
  "Dr. Emily Davis",
  "Prof. Robert Smith",
  "Dr. Lisa Brown"
];

const courses = [
  "Advanced Algorithms",
  "Database Systems",
  "Machine Learning",
  "Software Engineering",
  "Data Structures",
  "Computer Networks"
];

export function StudentFeedbackForm() {
  const [formData, setFormData] = useState<FeedbackFormData>({
    staffName: "",
    course: "",
    ratings: {},
    additionalComments: ""
  });

  const handleRatingChange = (questionId: string, rating: number) => {
    setFormData(prev => ({
      ...prev,
      ratings: {
        ...prev.ratings,
        [questionId]: rating
      }
    }));
  };

  const handleSubmit = async () => {
    if (!formData.staffName || !formData.course) {
      alert("Please select both staff member and course");
      return;
    }

    const unansweredQuestions = predefinedQuestions.filter(
      q => !formData.ratings[q.id]
    );

    if (unansweredQuestions.length > 0) {
      alert("Please rate all questions before submitting");
      return;
    }

    console.log("Submitting feedback:", formData);
    // Here you would typically send the data to your backend
    
    // Reset form after successful submission
    setFormData({
      staffName: "",
      course: "",
      ratings: {},
      additionalComments: ""
    });
    
    alert("Feedback submitted successfully!");
  };

  const StarRating = ({ questionId, currentRating }: { questionId: string; currentRating?: number }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((rating) => (
          <Star
            key={rating}
            className={cn(
              "w-5 h-5 cursor-pointer transition-colors",
              rating <= (currentRating || 0)
                ? "text-warning fill-warning"
                : "text-muted-foreground hover:text-warning"
            )}
            onClick={() => handleRatingChange(questionId, rating)}
          />
        ))}
        <span className="ml-2 text-sm text-muted-foreground">
          {currentRating ? `${currentRating}/5` : "Not rated"}
        </span>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Faculty Feedback Form
        </CardTitle>
        <CardDescription>
          Provide feedback about your instructor and course experience
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Staff and Course Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="staff-select">Select Staff Member</Label>
            <Select 
              value={formData.staffName} 
              onValueChange={(value) => setFormData(prev => ({...prev, staffName: value}))}
            >
              <SelectTrigger id="staff-select">
                <SelectValue placeholder="Choose a staff member" />
              </SelectTrigger>
              <SelectContent>
                {staffMembers.map((staff) => (
                  <SelectItem key={staff} value={staff}>
                    {staff}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="course-select">Select Course</Label>
            <Select 
              value={formData.course} 
              onValueChange={(value) => setFormData(prev => ({...prev, course: value}))}
            >
              <SelectTrigger id="course-select">
                <SelectValue placeholder="Choose a course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course} value={course}>
                    {course}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Rating Questions */}
        {formData.staffName && formData.course && (
          <div className="space-y-6">
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold mb-4">
                Feedback for {formData.staffName} - {formData.course}
              </h3>
              
              <div className="space-y-4">
                {predefinedQuestions.map((question) => (
                  <div key={question.id} className="space-y-2">
                    <Label className="text-sm font-medium">
                      {question.question}
                    </Label>
                    <StarRating 
                      questionId={question.id} 
                      currentRating={formData.ratings[question.id]} 
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Comments */}
            <div className="space-y-2">
              <Label htmlFor="comments">Additional Comments (Optional)</Label>
              <Textarea
                id="comments"
                placeholder="Share any additional thoughts or suggestions..."
                value={formData.additionalComments}
                onChange={(e) => setFormData(prev => ({...prev, additionalComments: e.target.value}))}
                className="min-h-[100px]"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button onClick={handleSubmit} className="gap-2">
                <Send className="w-4 h-4" />
                Submit Feedback
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}