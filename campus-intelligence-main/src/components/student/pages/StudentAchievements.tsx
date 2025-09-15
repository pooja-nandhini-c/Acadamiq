import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Award, Target, Calendar, CheckCircle, Medal } from "lucide-react";

export function StudentAchievements() {
  const achievements = [
    {
      id: 1,
      title: "Perfect Attendance",
      description: "Attended 100% of classes for a month",
      icon: Calendar,
      earned: true,
      earnedDate: "2024-01-15",
      rarity: "Rare",
      points: 100
    },
    {
      id: 2,
      title: "Assignment Ace",
      description: "Submitted 10 assignments on time",
      icon: CheckCircle,
      earned: true,
      earnedDate: "2024-01-10",
      rarity: "Common",
      points: 50
    },
    {
      id: 3,
      title: "Study Group Leader",
      description: "Successfully led a study group for 4 weeks",
      icon: Trophy,
      earned: true,
      earnedDate: "2024-01-08",
      rarity: "Uncommon",
      points: 75
    },
    {
      id: 4,
      title: "High Achiever",
      description: "Maintain GPA above 3.5 for a semester",
      icon: Star,
      earned: false,
      progress: 78,
      rarity: "Epic",
      points: 200
    },
    {
      id: 5,
      title: "Knowledge Sharer",
      description: "Upload 5 helpful resources",
      icon: Award,
      earned: false,
      progress: 60,
      rarity: "Uncommon",
      points: 75
    },
    {
      id: 6,
      title: "Feedback Champion",
      description: "Provide detailed feedback for 20 courses",
      icon: Medal,
      earned: false,
      progress: 25,
      rarity: "Rare",
      points: 100
    }
  ];

  const leaderboard = [
    { rank: 1, name: "Sarah Johnson", points: 2450, achievements: 24 },
    { rank: 2, name: "Mike Chen", points: 2280, achievements: 22 },
    { rank: 3, name: "You", points: 1850, achievements: 18 },
    { rank: 4, name: "Emily Davis", points: 1720, achievements: 19 },
    { rank: 5, name: "Alex Wilson", points: 1650, achievements: 16 }
  ];

  const milestones = [
    { title: "First Week Complete", completed: true, date: "2023-09-08" },
    { title: "First Assignment Submitted", completed: true, date: "2023-09-15" },
    { title: "Mid-term Exams", completed: true, date: "2023-11-15" },
    { title: "Final Exams", completed: false, progress: 45 },
    { title: "Graduation", completed: false, progress: 12 }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common": return "secondary";
      case "Uncommon": return "default";
      case "Rare": return "destructive";
      case "Epic": return "default";
      default: return "outline";
    }
  };

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case "Common": return "bg-secondary/10";
      case "Uncommon": return "bg-primary/10";
      case "Rare": return "bg-destructive/10";
      case "Epic": return "bg-warning/10";
      default: return "bg-muted/10";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Achievements & Progress</h1>
          <p className="text-muted-foreground">Track your academic milestones and earn rewards.</p>
        </div>
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">18</p>
                <p className="text-sm text-muted-foreground">Total Achievements</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">1,850</p>
                <p className="text-sm text-muted-foreground">Achievement Points</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">3rd</p>
                <p className="text-sm text-muted-foreground">Class Rank</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Medal className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">Rare Badges</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Achievements Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Achievements
            </CardTitle>
            <CardDescription>Your earned and in-progress achievements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {achievements.map((achievement) => {
              const IconComponent = achievement.icon;
              return (
                <div 
                  key={achievement.id} 
                  className={`p-4 rounded-lg border ${
                    achievement.earned 
                      ? `${getRarityBg(achievement.rarity)} border-current` 
                      : 'bg-muted/30 border-muted'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        achievement.earned ? 'bg-background' : 'bg-muted'
                      }`}>
                        <IconComponent className={`w-5 h-5 ${
                          achievement.earned ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      <div>
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {achievement.points} pts
                      </span>
                    </div>
                  </div>
                  
                  {achievement.earned ? (
                    <div className="flex items-center gap-2 text-sm text-success">
                      <CheckCircle className="w-4 h-4" />
                      <span>Earned on {achievement.earnedDate}</span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Medal className="w-5 h-5" />
              Class Leaderboard
            </CardTitle>
            <CardDescription>Top performers in your class</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {leaderboard.map((student) => (
              <div 
                key={student.rank} 
                className={`p-3 rounded-lg border ${
                  student.name === "You" ? 'bg-primary/5 border-primary/20' : 'bg-muted/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      student.rank === 1 ? 'bg-warning text-warning-foreground' :
                      student.rank === 2 ? 'bg-muted text-muted-foreground' :
                      student.rank === 3 ? 'bg-secondary text-secondary-foreground' :
                      'bg-background text-foreground border'
                    }`}>
                      {student.rank}
                    </div>
                    <div>
                      <h4 className={`font-medium ${student.name === "You" ? 'text-primary' : ''}`}>
                        {student.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {student.achievements} achievements
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{student.points.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Academic Milestones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Academic Milestones
          </CardTitle>
          <CardDescription>Major milestones in your academic journey</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  milestone.completed 
                    ? 'bg-success text-success-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {milestone.completed ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Target className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{milestone.title}</h4>
                  {milestone.completed ? (
                    <p className="text-sm text-muted-foreground">
                      Completed on {milestone.date}
                    </p>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        {milestone.progress}% complete
                      </p>
                      <Progress value={milestone.progress} className="h-2" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}