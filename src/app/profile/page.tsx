"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressRing } from "@/components/ui/progress-ring";
import { 
  MapPin,
  Mail,
  Phone,
  Globe,
  Github,
  Linkedin,
  ExternalLink,
  Edit,
  ArrowLeft,
  Award,
  BookOpen,
  Briefcase,
  Code,
  Star,
  Calendar,
  Download,
  Share2,
  Eye
} from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");

  const skillsData = [
    { name: "JavaScript", level: 85, category: "Programming", projects: 12, color: "gradient-primary" },
    { name: "React", level: 80, category: "Frontend", projects: 8, color: "gradient-accent" },
    { name: "Node.js", level: 70, category: "Backend", projects: 6, color: "gradient-secondary" },
    { name: "Python", level: 75, category: "Programming", projects: 10, color: "gradient-success" },
    { name: "SQL", level: 65, category: "Database", projects: 5, color: "gradient-primary" },
    { name: "UI/UX Design", level: 60, category: "Design", projects: 4, color: "gradient-accent" },
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Full-stack e-commerce application with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
      image: "/project1.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      status: "Completed",
      github: "https://github.com/johndoe/ecommerce",
      live: "https://ecommerce-demo.com",
      featured: true,
      views: 1234,
      likes: 89
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "/project2.jpg",
      technologies: ["React", "Firebase", "Material-UI", "Socket.io"],
      status: "Completed",
      github: "https://github.com/johndoe/taskapp",
      live: "https://taskapp-demo.com",
      featured: true,
      views: 876,
      likes: 67
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with location-based forecasts, historical data visualization, and severe weather alerts.",
      image: "/project3.jpg",
      technologies: ["JavaScript", "Chart.js", "OpenWeather API", "CSS3"],
      status: "Completed",
      github: "https://github.com/johndoe/weather",
      live: "https://weather-dashboard.com",
      featured: false,
      views: 543,
      likes: 34
    },
    {
      id: 4,
      title: "AI Chat Bot",
      description: "Intelligent chatbot using natural language processing to provide customer support and answer frequently asked questions.",
      image: "/project4.jpg",
      technologies: ["Python", "TensorFlow", "Flask", "NLP"],
      status: "In Progress",
      github: "https://github.com/johndoe/chatbot",
      live: null,
      featured: false,
      views: 321,
      likes: 23
    }
  ];

  const experience = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      duration: "Jun 2023 - Aug 2023",
      description: "Developed responsive web applications using React and TypeScript. Collaborated with the design team to implement user interfaces and improved application performance by 30%.",
      technologies: ["React", "TypeScript", "CSS3", "Git"]
    },
    {
      id: 2,
      title: "Web Development Freelancer",
      company: "Self-Employed",
      location: "Remote",
      duration: "Jan 2023 - Present",
      description: "Built custom websites for small businesses and startups. Managed end-to-end project delivery from client consultation to deployment and maintenance.",
      technologies: ["HTML", "CSS", "JavaScript", "WordPress", "PHP"]
    }
  ];

  const education = [
    {
      id: 1,
      institution: "Stanford University",
      degree: "Bachelor of Science in Computer Science",
      duration: "2021 - 2025",
      gpa: "3.8/4.0",
      relevant: ["Data Structures", "Algorithms", "Software Engineering", "Machine Learning"]
    },
    {
      id: 2,
      institution: "FreeCodeCamp",
      degree: "Full Stack Web Development Certification",
      duration: "2022",
      gpa: null,
      relevant: ["Responsive Web Design", "JavaScript", "APIs", "Data Visualization"]
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "Hackathon Winner",
      description: "1st place at Stanford CodeFest 2023",
      date: "March 2023",
      icon: <Award className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Open Source Contributor",
      description: "Contributed to 15+ open source projects",
      date: "Ongoing",
      icon: <Github className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Dean's List",
      description: "Academic excellence recognition",
      date: "Fall 2022, Spring 2023",
      icon: <BookOpen className="w-5 h-5" />
    }
  ];

  const skillCategories = [...new Set(skillsData.map(skill => skill.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="w-full px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Profile
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button className="gradient-primary text-white border-0 hover:opacity-90">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-8">
            <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
              <div className="text-center md:text-left">
                <Avatar className="w-32 h-32 mx-auto md:mx-0 mb-4">
                  <AvatarImage src="/profile-avatar.jpg" />
                  <AvatarFallback className="text-2xl">JD</AvatarFallback>
                </Avatar>
                <div className="flex justify-center md:justify-start space-x-4">
                  <Button variant="outline" size="sm">
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Globe className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-2">John Doe</h1>
                <p className="text-xl text-muted-foreground mb-4">
                  Full-Stack Developer & CS Student
                </p>
                <p className="text-sm text-muted-foreground mb-6 max-w-2xl leading-relaxed">
                  Passionate computer science student with experience in full-stack web development. 
                  I love building innovative solutions that make a difference. Currently seeking 
                  internship opportunities in software engineering.
                </p>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    San Francisco, CA
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    john.doe@stanford.edu
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-2" />
                    Available for internships
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge className="gradient-primary text-white">Full-Stack Developer</Badge>
                  <Badge className="gradient-accent text-white">React Specialist</Badge>
                  <Badge className="gradient-secondary text-white">Open Source Contributor</Badge>
                  <Badge className="gradient-success text-white">Hackathon Winner</Badge>
                </div>
              </div>

              <div className="text-center">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">15</div>
                    <div className="text-xs text-muted-foreground">Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">3.8</div>
                    <div className="text-xs text-muted-foreground">GPA</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">8</div>
                    <div className="text-xs text-muted-foreground">Skills</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">2</div>
                    <div className="text-xs text-muted-foreground">Years Exp</div>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Skills Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Code className="w-5 h-5 mr-2" />
                    Top Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skillsData.slice(0, 4).map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-4">
                    View All Skills
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Projects */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="w-5 h-5 mr-2" />
                    Featured Projects
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {projects.filter(p => p.featured).slice(0, 2).map((project) => (
                    <div key={project.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{project.title}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {project.views}
                          </div>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 mr-1" />
                            {project.likes}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-4">
                    View All Projects
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: "Completed React Advanced Course", time: "2 days ago", type: "learning" },
                    { action: "Published E-commerce Platform project", time: "1 week ago", type: "project" },
                    { action: "Won Stanford CodeFest 2023", time: "2 weeks ago", type: "achievement" },
                    { action: "Started AI Chat Bot project", time: "3 weeks ago", type: "project" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 pb-3 border-b border-border last:border-b-0">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {activity.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Skills Breakdown</CardTitle>
                    <CardDescription>My technical skills and proficiency levels</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {skillCategories.map((category) => (
                      <div key={category} className="space-y-4">
                        <h3 className="font-semibold text-lg">{category}</h3>
                        <div className="space-y-3">
                          {skillsData.filter(skill => skill.category === category).map((skill, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{skill.name}</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm text-muted-foreground">{skill.projects} projects</span>
                                  <span className="text-sm font-medium">{skill.level}%</span>
                                </div>
                              </div>
                              <Progress value={skill.level} className="h-3" />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Skill Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <ProgressRing percentage={78} size={120} strokeWidth={8}>
                      <div className="text-center">
                        <div className="text-2xl font-bold">78%</div>
                        <div className="text-xs text-muted-foreground">Overall</div>
                      </div>
                    </ProgressRing>
                    <p className="text-sm text-muted-foreground mt-4">
                      Based on {skillsData.length} skills across {skillCategories.length} categories
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Learning Goals</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { skill: "TypeScript", progress: 60 },
                      { skill: "Docker", progress: 30 },
                      { skill: "AWS", progress: 45 }
                    ].map((goal, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{goal.skill}</span>
                          <span className="text-sm text-muted-foreground">{goal.progress}%</span>
                        </div>
                        <Progress value={goal.progress} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="hover-lift">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </div>
                      <Badge variant={project.status === "Completed" ? "default" : "secondary"}>
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="w-full h-40 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 rounded-lg flex items-center justify-center">
                      <Code className="w-12 h-12 text-muted-foreground" />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-medium mb-2">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {project.views}
                          </div>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 mr-1" />
                            {project.likes}
                          </div>
                        </div>
                        {project.featured && (
                          <Badge className="gradient-primary text-white text-xs">Featured</Badge>
                        )}
                      </div>

                      <div className="flex space-x-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Github className="w-3 h-3 mr-2" />
                          Code
                        </Button>
                        {project.live && (
                          <Button size="sm" className="flex-1 gradient-primary text-white border-0 hover:opacity-90">
                            <ExternalLink className="w-3 h-3 mr-2" />
                            Live Demo
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience" className="space-y-8">
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="w-5 h-5 mr-2" />
                    Work Experience
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 border-muted pl-6 pb-6 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{exp.title}</h3>
                          <p className="text-purple-600 font-medium">{exp.company}</p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {exp.location}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {exp.duration}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-3 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, index) => (
                          <Badge key={index} className="skill-tag-blue text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id} className="border-l-2 border-muted pl-6 pb-6 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{edu.degree}</h3>
                          <p className="text-purple-600 font-medium">{edu.institution}</p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {edu.duration}
                            </div>
                            {edu.gpa && (
                              <div>GPA: {edu.gpa}</div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {edu.relevant.map((course, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className="text-center hover-lift">
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center text-white mx-auto mb-4">
                      {achievement.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{achievement.title}</h3>
                    <p className="text-muted-foreground mb-3">{achievement.description}</p>
                    <Badge variant="outline">{achievement.date}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Certifications & Awards</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Professional Certifications</h4>
                    <div className="space-y-3">
                      {[
                        "AWS Cloud Practitioner",
                        "Google Analytics Certified",
                        "MongoDB Developer Associate"
                      ].map((cert, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Award className="w-4 h-4 text-purple-600" />
                          <span className="text-sm">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Academic Honors</h4>
                    <div className="space-y-3">
                      {[
                        "Dean's List (Fall 2022, Spring 2023)",
                        "CS Department Recognition",
                        "Outstanding Student Award"
                      ].map((honor, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Star className="w-4 h-4 text-yellow-600" />
                          <span className="text-sm">{honor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}