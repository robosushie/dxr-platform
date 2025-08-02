"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProgressRing } from "@/components/ui/progress-ring";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Star,
  ArrowLeft,
  BookOpen,
  Code,
  Trophy,
  Target,
  Zap,
  PlayCircle,
  ExternalLink,
  Plus,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { ModernNavigation } from "@/components/navigation/ModernNavigation";

interface RoadmapItem {
  id: number;
  title: string;
  description: string;
  type: "course" | "project" | "milestone" | "skill";
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  status: "completed" | "in-progress" | "upcoming";
  progress: number;
  skills: string[];
  resources: {
    name: string;
    type: "course" | "article" | "video" | "practice";
    url: string;
    provider: string;
  }[];
  phase: number;
}

export default function RoadmapPage() {
  const [selectedCareer, setSelectedCareer] = useState("software-engineer");
  const [selectedPhase, setSelectedPhase] = useState("all");

  const careerOptions = [
    { value: "software-engineer", label: "Software Engineer" },
    { value: "data-scientist", label: "Data Scientist" },
    { value: "product-manager", label: "Product Manager" },
    { value: "ux-designer", label: "UX Designer" },
    { value: "devops-engineer", label: "DevOps Engineer" },
  ];

  const roadmapData: RoadmapItem[] = [
    {
      id: 1,
      title: "Programming Fundamentals",
      description:
        "Master the basics of programming with JavaScript and understand core computer science concepts.",
      type: "course",
      duration: "4 weeks",
      difficulty: "Beginner",
      status: "completed",
      progress: 100,
      skills: ["JavaScript", "Problem Solving", "Algorithms"],
      resources: [
        {
          name: "JavaScript Basics",
          type: "course",
          url: "#",
          provider: "FreeCodeCamp",
        },
        {
          name: "CS50 Introduction",
          type: "course",
          url: "#",
          provider: "Harvard",
        },
        {
          name: "Algorithms Practice",
          type: "practice",
          url: "#",
          provider: "LeetCode",
        },
      ],
      phase: 1,
    },
    {
      id: 2,
      title: "Web Development Basics",
      description:
        "Learn HTML, CSS, and responsive design principles to build your first websites.",
      type: "course",
      duration: "3 weeks",
      difficulty: "Beginner",
      status: "completed",
      progress: 100,
      skills: ["HTML", "CSS", "Responsive Design"],
      resources: [
        {
          name: "HTML & CSS Course",
          type: "course",
          url: "#",
          provider: "Codecademy",
        },
        {
          name: "Flexbox Guide",
          type: "article",
          url: "#",
          provider: "CSS Tricks",
        },
        { name: "Grid Layout", type: "video", url: "#", provider: "YouTube" },
      ],
      phase: 1,
    },
    {
      id: 3,
      title: "React Fundamentals",
      description:
        "Build interactive user interfaces with React, including components, hooks, and state management.",
      type: "course",
      duration: "5 weeks",
      difficulty: "Intermediate",
      status: "in-progress",
      progress: 65,
      skills: ["React", "JSX", "State Management", "Hooks"],
      resources: [
        {
          name: "React Documentation",
          type: "article",
          url: "#",
          provider: "React",
        },
        { name: "React Course", type: "course", url: "#", provider: "Udemy" },
        {
          name: "React Hooks Deep Dive",
          type: "video",
          url: "#",
          provider: "YouTube",
        },
      ],
      phase: 2,
    },
    {
      id: 4,
      title: "Personal Portfolio Website",
      description:
        "Create a professional portfolio website showcasing your projects and skills.",
      type: "project",
      duration: "2 weeks",
      difficulty: "Intermediate",
      status: "upcoming",
      progress: 0,
      skills: ["React", "CSS", "Deployment", "Git"],
      resources: [
        {
          name: "Portfolio Examples",
          type: "article",
          url: "#",
          provider: "Dev.to",
        },
        {
          name: "Netlify Deployment",
          type: "course",
          url: "#",
          provider: "Netlify",
        },
        { name: "Git & GitHub", type: "course", url: "#", provider: "GitHub" },
      ],
      phase: 2,
    },
    {
      id: 5,
      title: "Backend Development with Node.js",
      description:
        "Learn server-side development, APIs, and database integration with Node.js and Express.",
      type: "course",
      duration: "6 weeks",
      difficulty: "Intermediate",
      status: "upcoming",
      progress: 0,
      skills: ["Node.js", "Express", "APIs", "MongoDB"],
      resources: [
        {
          name: "Node.js Course",
          type: "course",
          url: "#",
          provider: "Node University",
        },
        {
          name: "Express.js Guide",
          type: "article",
          url: "#",
          provider: "MDN",
        },
        {
          name: "MongoDB Tutorial",
          type: "course",
          url: "#",
          provider: "MongoDB",
        },
      ],
      phase: 3,
    },
    {
      id: 6,
      title: "Full-Stack E-commerce Project",
      description:
        "Build a complete e-commerce application with user authentication, payment processing, and admin dashboard.",
      type: "project",
      duration: "8 weeks",
      difficulty: "Advanced",
      status: "upcoming",
      progress: 0,
      skills: ["Full-Stack", "Authentication", "Payment Processing", "Testing"],
      resources: [
        {
          name: "E-commerce Tutorial",
          type: "course",
          url: "#",
          provider: "YouTube",
        },
        {
          name: "Stripe Integration",
          type: "course",
          url: "#",
          provider: "Stripe",
        },
        {
          name: "Jest Testing",
          type: "course",
          url: "#",
          provider: "Testing Library",
        },
      ],
      phase: 3,
    },
    {
      id: 7,
      title: "System Design & Architecture",
      description:
        "Understand scalable system design principles and prepare for technical interviews.",
      type: "course",
      duration: "4 weeks",
      difficulty: "Advanced",
      status: "upcoming",
      progress: 0,
      skills: ["System Design", "Architecture", "Scalability", "Databases"],
      resources: [
        {
          name: "System Design Primer",
          type: "article",
          url: "#",
          provider: "GitHub",
        },
        {
          name: "Designing Data-Intensive Applications",
          type: "course",
          url: "#",
          provider: "O'Reilly",
        },
        {
          name: "System Design Interview",
          type: "practice",
          url: "#",
          provider: "Pramp",
        },
      ],
      phase: 4,
    },
    {
      id: 8,
      title: "Job Search & Interview Preparation",
      description:
        "Prepare for technical interviews, optimize your resume, and start applying to companies.",
      type: "milestone",
      duration: "4 weeks",
      difficulty: "Intermediate",
      status: "upcoming",
      progress: 0,
      skills: [
        "Interview Prep",
        "Resume Writing",
        "Networking",
        "Communication",
      ],
      resources: [
        {
          name: "Cracking the Coding Interview",
          type: "course",
          url: "#",
          provider: "LeetCode",
        },
        {
          name: "Resume Templates",
          type: "article",
          url: "#",
          provider: "DREATE",
        },
        {
          name: "Mock Interviews",
          type: "practice",
          url: "#",
          provider: "Pramp",
        },
      ],
      phase: 4,
    },
  ];

  const phases = [
    {
      id: 1,
      name: "Foundation",
      description: "Build fundamental programming skills",
      color: "gradient-primary",
    },
    {
      id: 2,
      name: "Frontend Development",
      description: "Master frontend technologies",
      color: "gradient-accent",
    },
    {
      id: 3,
      name: "Full-Stack Development",
      description: "Learn backend and full-stack development",
      color: "gradient-secondary",
    },
    {
      id: 4,
      name: "Career Preparation",
      description: "Prepare for job applications",
      color: "gradient-success",
    },
  ];

  const filteredRoadmap =
    selectedPhase === "all"
      ? roadmapData
      : roadmapData.filter((item) => item.phase === parseInt(selectedPhase));

  const overallProgress = Math.round(
    roadmapData.reduce((acc, item) => acc + item.progress, 0) /
      roadmapData.length
  );

  const completedItems = roadmapData.filter(
    (item) => item.status === "completed"
  ).length;
  const inProgressItems = roadmapData.filter(
    (item) => item.status === "in-progress"
  ).length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-blue-500" />;
      default:
        return <Calendar className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="w-4 h-4" />;
      case "project":
        return <Code className="w-4 h-4" />;
      case "milestone":
        return <Trophy className="w-4 h-4" />;
      case "skill":
        return <Target className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-700 border-green-200";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Advanced":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <ModernNavigation currentPage="roadmap" />
      {/* <nav className="w-full px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Learning Roadmap
              </span>
            </div>
          </div>
        </div>
      </nav> */}

      <div className="max-w-7xl mx-auto p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Your Learning Journey</h1>
              <p className="text-muted-foreground">
                Follow your personalized roadmap to achieve your career goals
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <Select value={selectedCareer} onValueChange={setSelectedCareer}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {careerOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button className="gradient-primary text-white border-0 hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                Custom Goal
              </Button>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <ProgressRing
                  percentage={overallProgress}
                  size={80}
                  strokeWidth={6}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold">{overallProgress}%</div>
                    <div className="text-xs text-muted-foreground">
                      Complete
                    </div>
                  </div>
                </ProgressRing>
                <h3 className="font-semibold mt-3">Overall Progress</h3>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {completedItems}
                </div>
                <h3 className="font-semibold text-green-600">Completed</h3>
                <p className="text-sm text-muted-foreground">
                  Learning modules
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {inProgressItems}
                </div>
                <h3 className="font-semibold text-blue-600">In Progress</h3>
                <p className="text-sm text-muted-foreground">Active learning</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  24
                </div>
                <h3 className="font-semibold text-purple-600">Weeks</h3>
                <p className="text-sm text-muted-foreground">
                  Estimated completion
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Phase Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedPhase === "all" ? "default" : "outline"}
              onClick={() => setSelectedPhase("all")}
              className={
                selectedPhase === "all"
                  ? "gradient-primary text-white border-0"
                  : ""
              }
            >
              All Phases
            </Button>
            {phases.map((phase) => (
              <Button
                key={phase.id}
                variant={
                  selectedPhase === phase.id.toString() ? "default" : "outline"
                }
                onClick={() => setSelectedPhase(phase.id.toString())}
                className={
                  selectedPhase === phase.id.toString()
                    ? "gradient-primary text-white border-0"
                    : ""
                }
              >
                Phase {phase.id}: {phase.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div className="space-y-8">
          {phases.map((phase) => {
            const phaseItems = roadmapData.filter(
              (item) => item.phase === phase.id
            );
            if (
              selectedPhase !== "all" &&
              selectedPhase !== phase.id.toString()
            )
              return null;

            return (
              <div key={phase.id} className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-12 h-12 ${phase.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}
                  >
                    {phase.id}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{phase.name}</h2>
                    <p className="text-muted-foreground">{phase.description}</p>
                  </div>
                </div>

                <div className="ml-6 border-l-2 border-muted pl-8 space-y-6">
                  {phaseItems.map((item, index) => (
                    <div key={item.id} className="relative">
                      <div className="absolute -left-11 w-6 h-6 bg-background border-2 border-muted rounded-full flex items-center justify-center">
                        {getStatusIcon(item.status)}
                      </div>

                      <Card className="hover-lift">
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                {getTypeIcon(item.type)}
                                <CardTitle className="text-xl">
                                  {item.title}
                                </CardTitle>
                                <Badge
                                  className={getDifficultyColor(
                                    item.difficulty
                                  )}
                                >
                                  {item.difficulty}
                                </Badge>
                              </div>
                              <CardDescription className="text-base leading-relaxed">
                                {item.description}
                              </CardDescription>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" className="mb-2">
                                {item.duration}
                              </Badge>
                              {item.status === "in-progress" && (
                                <div className="mt-2">
                                  <Progress
                                    value={item.progress}
                                    className="w-20 h-2"
                                  />
                                  <span className="text-xs text-muted-foreground">
                                    {item.progress}%
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          {/* Skills */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">
                              Skills You'll Learn
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {item.skills.map((skill, skillIndex) => (
                                <Badge
                                  key={skillIndex}
                                  className="skill-tag-blue text-xs"
                                >
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {/* Resources */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">
                              Learning Resources
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {item.resources.map((resource, resourceIndex) => (
                                <div
                                  key={resourceIndex}
                                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                                >
                                  <div className="flex items-center space-x-2">
                                    {resource.type === "course" && (
                                      <BookOpen className="w-4 h-4 text-blue-500" />
                                    )}
                                    {resource.type === "video" && (
                                      <PlayCircle className="w-4 h-4 text-red-500" />
                                    )}
                                    {resource.type === "article" && (
                                      <FileText className="w-4 h-4 text-green-500" />
                                    )}
                                    {resource.type === "practice" && (
                                      <Code className="w-4 h-4 text-purple-500" />
                                    )}
                                    <div>
                                      <p className="text-sm font-medium">
                                        {resource.name}
                                      </p>
                                      <p className="text-xs text-muted-foreground">
                                        {resource.provider}
                                      </p>
                                    </div>
                                  </div>
                                  <Button variant="ghost" size="sm">
                                    <ExternalLink className="w-3 h-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-2 pt-4 border-t">
                            {item.status === "upcoming" && (
                              <Button className="gradient-primary text-white border-0 hover:opacity-90">
                                <PlayCircle className="w-4 h-4 mr-2" />
                                Start Learning
                              </Button>
                            )}
                            {item.status === "in-progress" && (
                              <Button className="gradient-accent text-white border-0 hover:opacity-90">
                                <PlayCircle className="w-4 h-4 mr-2" />
                                Continue
                              </Button>
                            )}
                            {item.status === "completed" && (
                              <Button variant="outline" disabled>
                                <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
                                Completed
                              </Button>
                            )}
                            <Button variant="outline">
                              <Star className="w-4 h-4 mr-2" />
                              Save
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
