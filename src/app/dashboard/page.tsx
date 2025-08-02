"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProgressRing } from "@/components/ui/progress-ring";
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Target, 
  Zap, 
  Calendar,
  Bell,
  Search,
  Settings,
  Plus,
  ArrowRight,
  Star,
  Award,
  Briefcase
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const setupTasks = [
    { id: 1, task: "Complete profile setup", completed: true },
    { id: 2, task: "Choose career interests", completed: true },
    { id: 3, task: "Take skills assessment", completed: false },
    { id: 4, task: "Connect LinkedIn profile", completed: false },
    { id: 5, task: "Join your first community", completed: false },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "course",
      title: "Completed 'React Fundamentals' lesson",
      time: "2 hours ago",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 2,
      type: "achievement",
      title: "Earned 'Quick Learner' badge",
      time: "1 day ago",
      icon: <Award className="w-4 h-4" />,
    },
    {
      id: 3,
      type: "network",
      title: "Connected with Sarah Chen",
      time: "2 days ago",
      icon: <Users className="w-4 h-4" />,
    },
  ];

  const recommendedActions = [
    {
      id: 1,
      title: "Take Skills Assessment",
      description: "Discover your strengths and areas for improvement",
      icon: <Target className="w-5 h-5" />,
      color: "gradient-primary",
    },
    {
      id: 2,
      title: "Explore Career Paths",
      description: "Find roles that match your interests and skills",
      icon: <Briefcase className="w-5 h-5" />,
      color: "gradient-accent",
    },
    {
      id: 3,
      title: "Join Study Group",
      description: "Connect with peers learning similar topics",
      icon: <Users className="w-5 h-5" />,
      color: "gradient-secondary",
    },
  ];

  const completedTasks = setupTasks.filter(task => task.completed).length;
  const progressPercentage = (completedTasks / setupTasks.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="w-full px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              DREATE
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            <Avatar className="w-8 h-8">
              <AvatarImage src="/avatar.jpg" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
          <p className="text-muted-foreground">
            Ready to continue your career development journey?
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="bento-grid mb-8">
          {/* Setup Progress - Large Card */}
          <Card className="bento-card col-span-12 md:col-span-6 lg:col-span-4 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-500" />
                Setup Progress
              </CardTitle>
              <CardDescription>Complete your profile to get personalized recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <ProgressRing percentage={progressPercentage} size={80} strokeWidth={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{completedTasks}</div>
                    <div className="text-xs text-muted-foreground">of {setupTasks.length}</div>
                  </div>
                </ProgressRing>
                <div className="flex-1 ml-6 space-y-2">
                  {setupTasks.slice(0, 3).map((task) => (
                    <div key={task.id} className="flex items-center text-sm">
                      {task.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                      ) : (
                        <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                      )}
                      <span className={task.completed ? "line-through text-muted-foreground" : ""}>
                        {task.task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <Button className="w-full gradient-primary text-white border-0 hover:opacity-90">
                Continue Setup
              </Button>
            </CardContent>
          </Card>

          {/* Learning Progress */}
          <Card className="bento-card col-span-12 md:col-span-6 lg:col-span-4 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
                Learning Progress
              </CardTitle>
              <CardDescription>Your weekly learning stats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-center">
                  <ProgressRing percentage={68} size={90} strokeWidth={6}>
                    <div className="text-center">
                      <div className="text-2xl font-bold">68%</div>
                      <div className="text-xs text-muted-foreground">Complete</div>
                    </div>
                  </ProgressRing>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">12</div>
                    <div className="text-xs text-muted-foreground">Hours This Week</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">5</div>
                    <div className="text-xs text-muted-foreground">Completed Lessons</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bento-card col-span-12 lg:col-span-4 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                Quick Launch
              </CardTitle>
              <CardDescription>Jump into your favorite tools</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                <Link href="/feed">
                  <Button variant="outline" className="w-full h-16 flex flex-col">
                    <Users className="w-5 h-5 mb-1" />
                    <span className="text-xs">Feed</span>
                  </Button>
                </Link>
                <Link href="/career-listing">
                  <Button variant="outline" className="w-full h-16 flex flex-col">
                    <Target className="w-5 h-5 mb-1" />
                    <span className="text-xs">Careers</span>
                  </Button>
                </Link>
                <Link href="/career-visualizer">
                  <Button variant="outline" className="w-full h-16 flex flex-col">
                    <Target className="w-5 h-5 mb-1" />
                    <span className="text-xs">Graph</span>
                  </Button>
                </Link>
                <Link href="/ask-ai">
                  <Button variant="outline" className="w-full h-16 flex flex-col">
                    <BookOpen className="w-5 h-5 mb-1" />
                    <span className="text-xs">Ask AI</span>
                  </Button>
                </Link>
                <Link href="/roadmap">
                  <Button variant="outline" className="w-full h-16 flex flex-col">
                    <Calendar className="w-5 h-5 mb-1" />
                    <span className="text-xs">Roadmap</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bento-card col-span-12 md:col-span-6 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <Clock className="w-5 h-5 mr-2 text-purple-500" />
                Recent Activity
              </CardTitle>
              <CardDescription>Your latest achievements and progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3">
                    <div className="w-8 h-8 gradient-accent rounded-full flex items-center justify-center text-white">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" className="w-full mt-4">
                  View All Activity
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Actions */}
          <Card className="bento-card col-span-12 md:col-span-6 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <Star className="w-5 h-5 mr-2 text-orange-500" />
                Recommended for You
              </CardTitle>
              <CardDescription>Actions to accelerate your growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recommendedActions.map((action) => (
                  <div key={action.id} className="p-3 rounded-xl border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                        {action.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{action.title}</h4>
                        <p className="text-xs text-muted-foreground">{action.description}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="bento-card col-span-12 md:col-span-6 lg:col-span-4 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <Award className="w-5 h-5 mr-2 text-gold-500" />
                Achievements
              </CardTitle>
              <CardDescription>Your latest badges and milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mb-2">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">Quick Learner</Badge>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mb-2">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">Team Player</Badge>
                  </div>
                </div>
                <div className="text-center pt-2">
                  <p className="text-sm font-medium">12 Total Badges</p>
                  <Button variant="ghost" size="sm" className="mt-2">
                    View All
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="bento-card col-span-12 md:col-span-6 lg:col-span-8 hover-lift">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-indigo-500" />
                Upcoming Events
              </CardTitle>
              <CardDescription>Don't miss these opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">Tech Career Fair</h4>
                    <Badge className="gradient-primary text-white text-xs">Tomorrow</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Virtual networking event with top tech companies</p>
                  <Button size="sm" variant="outline">Register</Button>
                </div>
                <div className="p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">AI Workshop</h4>
                    <Badge variant="secondary" className="text-xs">Next Week</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Learn the fundamentals of machine learning</p>
                  <Button size="sm" variant="outline">Learn More</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}