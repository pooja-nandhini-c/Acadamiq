import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useUserRole } from "@/hooks/useUserRole";

interface CreateCourseDialogProps {
  onCourseCreated: () => void;
}

const CLASS_SECTIONS = [
  "1st Year",
  "2nd Year", 
  "3rd Year",
  "4th Year"
];

const SEMESTERS = [
  "Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5",
  "Semester 6", "Semester 7", "Semester 8", "Semester 9", "Semester 10"
];

export function CreateCourseDialog({ onCourseCreated }: CreateCourseDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { profile, role } = useUserRole();

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    semester: "",
    class_sections: [] as string[],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Course creation started', { formData, profile });
    
    if (!profile) {
      toast({
        title: "Profile not ready",
        description: "Please sign in again or wait a moment and retry.",
        variant: "destructive",
      });
      console.log('No profile found');
      return;
    }

    if (role !== 'faculty') {
      toast({
        title: "Not allowed",
        description: "Only faculty can create courses.",
        variant: "destructive",
      });
      console.log('User role is not faculty:', role);
      return;
    }

    if (!formData.semester || formData.class_sections.length === 0) {
      toast({
        title: "Missing details",
        description: "Select a semester and at least one class section.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Always use the authenticated user's id as faculty_id
      const facultyId = profile.user_id;
      
      // Ensure a matching faculty row exists keyed by user id
      const { error: upsertFacultyError } = await supabase
        .from('faculty')
        .upsert(
          {
            id: facultyId,
            email: profile.email,
            name: profile.name,
            department: profile.department || 'Mathematics'
          },
          { onConflict: 'id' }
        );
      if (upsertFacultyError) {
        console.error('Faculty upsert error:', upsertFacultyError);
        throw upsertFacultyError;
      }

      console.log('Inserting course with data:', {
        name: formData.name,
        code: formData.code,
        description: formData.description,
        faculty_id: facultyId,
        semester: formData.semester,
        class_sections: formData.class_sections,
        year: new Date().getFullYear(),
      });

      const { error } = await supabase
        .from('courses')
        .insert({
          name: formData.name,
          code: formData.code,
          description: formData.description,
          faculty_id: facultyId,
          semester: formData.semester,
          class_sections: formData.class_sections,
          year: new Date().getFullYear(),
        });

      console.log('Course insertion result:', { error });

      if (error) {
        console.error('Course insertion error:', error);
        throw error;
      }

      console.log('Course created successfully');
      toast({
        title: "Success",
        description: "Course created successfully",
      });

      setFormData({
        name: "",
        code: "",
        description: "",
        semester: "",
        class_sections: [],
      });
      setOpen(false);
      onCourseCreated();
    } catch (error) {
      console.error('Error creating course:', error);
      toast({
        title: "Error",
        description: `Failed to create course: ${error.message || 'Unknown error'}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClassSectionChange = (section: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      class_sections: checked
        ? [...prev.class_sections, section]
        : prev.class_sections.filter(s => s !== section)
    }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Course
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Course</DialogTitle>
          <DialogDescription>
            Create a new course and assign it to one or more class sections.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Course Name</Label>
              <Input
                id="name"
                placeholder="e.g., Data Structures and Algorithms"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="code">Course Code</Label>
              <Input
                id="code"
                placeholder="e.g., CSE301"
                value={formData.code}
                onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Course description..."
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Select
                value={formData.semester}
                onValueChange={(value) => setFormData(prev => ({ ...prev, semester: value }))}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  {SEMESTERS.map((semester) => (
                    <SelectItem key={semester} value={semester}>
                      {semester}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Class Sections</Label>
              <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                {CLASS_SECTIONS.map((section) => (
                  <div key={section} className="flex items-center space-x-2">
                    <Checkbox
                      id={section}
                      checked={formData.class_sections.includes(section)}
                      onCheckedChange={(checked) => 
                        handleClassSectionChange(section, checked as boolean)
                      }
                    />
                    <Label htmlFor={section} className="text-sm">
                      {section}
                    </Label>
                  </div>
                ))}
              </div>
              {formData.class_sections.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Please select at least one class section.
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading || formData.class_sections.length === 0}
            >
              {loading ? "Creating..." : "Create Course"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}