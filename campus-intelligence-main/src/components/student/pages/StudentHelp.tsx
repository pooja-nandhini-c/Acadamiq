import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  HelpCircle, 
  MessageCircle, 
  Phone, 
  Mail, 
  Search, 
  BookOpen,
  FileText,
  Video,
  Users,
  Clock,
  Send
} from "lucide-react";

export function StudentHelp() {
  const faqs = [
    {
      category: "Academic",
      question: "How do I check my grades?",
      answer: "You can view your grades in the Courses section. Click on any course to see detailed grade breakdowns."
    },
    {
      category: "Technical", 
      question: "I can't access the online lectures. What should I do?",
      answer: "Try refreshing your browser first. If the issue persists, contact IT support at support@academiq.edu"
    },
    {
      category: "Academic",
      question: "How do I drop a course?",
      answer: "Course drops must be done before the deadline. Contact your academic advisor or visit the registrar's office."
    },
    {
      category: "General",
      question: "Where can I find study groups?",
      answer: "Check the Study Groups section in your dashboard to find or create study groups for your courses."
    }
  ];

  const supportOptions = [
    {
      title: "Academic Advisor",
      description: "Get help with course selection, academic planning, and degree requirements",
      contact: "advisor@academiq.edu",
      availability: "Mon-Fri 9AM-5PM",
      icon: BookOpen
    },
    {
      title: "IT Support",
      description: "Technical issues with the portal, online lectures, or system access",
      contact: "support@academiq.edu",
      availability: "24/7",
      icon: Phone
    },
    {
      title: "Student Services",
      description: "General inquiries about student life, events, and campus resources",
      contact: "services@academiq.edu",
      availability: "Mon-Fri 8AM-6PM",
      icon: Users
    },
    {
      title: "Financial Aid",
      description: "Questions about scholarships, grants, and payment options",
      contact: "aid@academiq.edu",
      availability: "Mon-Fri 9AM-4PM",
      icon: FileText
    }
  ];

  const tutorials = [
    {
      title: "Getting Started with AcademIQ",
      description: "Learn the basics of navigating the student portal",
      duration: "5 min",
      type: "Video",
      difficulty: "Beginner"
    },
    {
      title: "Managing Your Course Schedule",
      description: "How to view and organize your class timetable",
      duration: "3 min", 
      type: "Guide",
      difficulty: "Beginner"
    },
    {
      title: "Submitting Assignments Online",
      description: "Step-by-step guide to assignment submission",
      duration: "7 min",
      type: "Video",
      difficulty: "Intermediate"
    },
    {
      title: "Using Study Groups Effectively",
      description: "Tips for joining and participating in study groups",
      duration: "4 min",
      type: "Guide",
      difficulty: "Intermediate"
    }
  ];

  const recentTickets = [
    {
      id: "T-2024-001",
      subject: "Cannot access Database course materials",
      status: "In Progress",
      created: "2024-01-15",
      category: "Technical"
    },
    {
      id: "T-2024-002", 
      subject: "Grade discrepancy in ML assignment",
      status: "Resolved",
      created: "2024-01-12",
      category: "Academic"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Help & Support</h1>
          <p className="text-muted-foreground">Get assistance and find answers to common questions.</p>
        </div>
        <Button className="gap-2">
          <MessageCircle className="w-4 h-4" />
          Contact Support
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">&lt; 2hr</p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-sm text-muted-foreground">Open Tickets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">98%</p>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Help Tabs */}
      <Tabs defaultValue="faq" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="support">Contact Support</TabsTrigger>
          <TabsTrigger value="tutorials">Tutorials</TabsTrigger>
          <TabsTrigger value="tickets">My Tickets</TabsTrigger>
        </TabsList>

        <TabsContent value="faq" className="space-y-4">
          {/* FAQ Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search frequently asked questions..." className="pl-10" />
              </div>
            </CardContent>
          </Card>

          {/* FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                    <Badge variant="outline">{faq.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="support" className="space-y-6">
          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {supportOptions.map((option, index) => {
              const IconComponent = option.icon;
              return (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-muted">
                        <IconComponent className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{option.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {option.description}
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{option.contact}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{option.availability}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Submit a Support Ticket</CardTitle>
              <CardDescription>Describe your issue and we'll get back to you soon</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Subject</label>
                  <Input placeholder="Brief description of your issue" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Input placeholder="Academic, Technical, General..." />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea 
                  placeholder="Please provide detailed information about your issue..."
                  className="min-h-[120px]"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Save Draft</Button>
                <Button className="gap-2">
                  <Send className="w-4 h-4" />
                  Submit Ticket
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tutorials" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tutorials.map((tutorial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{tutorial.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {tutorial.description}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted">
                      {tutorial.type === "Video" ? (
                        <Video className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{tutorial.type}</Badge>
                      <Badge variant="secondary">{tutorial.difficulty}</Badge>
                      <span className="text-sm text-muted-foreground">{tutorial.duration}</span>
                    </div>
                    <Button size="sm">View</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tickets" className="space-y-4">
          <div className="space-y-4">
            {recentTickets.map((ticket) => (
              <Card key={ticket.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{ticket.subject}</h3>
                      <p className="text-sm text-muted-foreground">
                        Ticket ID: {ticket.id} • Created: {ticket.created}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">{ticket.category}</Badge>
                      <Badge 
                        variant={ticket.status === "Resolved" ? "default" : "secondary"}
                      >
                        {ticket.status}
                      </Badge>
                      <Button variant="outline" size="sm">View Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}