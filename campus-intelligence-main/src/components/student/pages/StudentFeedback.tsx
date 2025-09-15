import { StudentFeedbackForm } from "@/components/student/StudentFeedbackForm";

export function StudentFeedback() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Course Feedback</h1>
        <p className="text-muted-foreground">Provide feedback to help improve your courses.</p>
      </div>
      
      <StudentFeedbackForm />
    </div>
  );
}