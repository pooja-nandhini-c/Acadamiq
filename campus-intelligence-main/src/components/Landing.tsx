import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, Settings, BookOpen, BarChart3, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-campus.jpg";

const Landing = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>("");

  const roles = [
    {
      id: "student",
      title: "Student",
      description: "Access your courses, assignments, and academic resources",
      icon: GraduationCap,
      features: ["View Timetable", "Track Assignments", "Study Planner", "Resource Hub"],
      color: "bg-primary"
    },
    {
      id: "faculty",
      title: "Faculty",
      description: "Manage courses, students, and educational content",
      icon: Users,
      features: ["Course Management", "Grade Assignments", "Feedback Analytics", "Student Tracking"],
      color: "bg-secondary"
    },
    {
      id: "admin",
      title: "Administrator",
      description: "Oversee university operations and manage resources",
      icon: Settings,
      features: ["Facility Management", "Event Planning", "Report Generation", "System Analytics"],
      color: "bg-accent"
    }
  ];

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    navigate(`/auth`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Welcome to <span className="text-secondary">AcademIQ</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Your AI-Enhanced University Portal for Students, Faculty, and Administrators
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" onClick={() => navigate("/auth")} className="px-8">
              Sign In
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/auth/register")} className="px-8 bg-white/10 border-white/20 text-white hover:bg-white/20">
              Create Account
            </Button>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <BookOpen className="w-5 h-5 text-secondary" />
              <span className="text-white font-medium">Smart Learning</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <BarChart3 className="w-5 h-5 text-secondary" />
              <span className="text-white font-medium">AI Analytics</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <Calendar className="w-5 h-5 text-secondary" />
              <span className="text-white font-medium">Integrated Management</span>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Choose Your Role
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your role to access personalized features and dashboard designed for your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {roles.map((role) => {
            const IconComponent = role.icon;
            return (
              <Card 
                key={role.id}
                className="group cursor-pointer transition-all duration-300 hover:shadow-xl border-2 hover:border-primary/20"
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 rounded-full ${role.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-foreground">{role.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {role.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {role.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full mt-6 group-hover:scale-105 transition-transform duration-300"
                    variant="outline"
                  >
                    Access {role.title} Portal
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Powered by AI & Machine Learning
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            Experience the future of education management with intelligent features designed to enhance learning, teaching, and administration.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Smart Analytics", desc: "AI-powered insights and predictions", icon: "📊" },
              { title: "Automated Grading", desc: "Intelligent assessment and feedback", icon: "🎯" },
              { title: "Plagiarism Detection", desc: "Advanced content verification", icon: "🔍" },
              { title: "Personalized Learning", desc: "Adaptive study recommendations", icon: "🧠" }
            ].map((feature, index) => (
              <div key={index} className="bg-background rounded-lg p-6 shadow-sm">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;