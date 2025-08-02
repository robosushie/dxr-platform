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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Heart,
  MessageCircle,
  Share2,
  Search,
  Filter,
  Plus,
  Image as ImageIcon,
  Link as LinkIcon,
  Calendar,
  Trophy,
  TrendingUp,
  Users,
  Briefcase,
  BookOpen,
  Code,
  Lightbulb,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { ModernNavigation } from "@/components/navigation/ModernNavigation";

export default function FeedPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState("");

  const filters = [
    { id: "all", label: "All Posts", icon: <TrendingUp className="w-4 h-4" /> },
    {
      id: "hackathons",
      label: "Hackathons",
      icon: <Code className="w-4 h-4" />,
    },
    {
      id: "industry",
      label: "Industry News",
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      id: "success",
      label: "Success Stories",
      icon: <Trophy className="w-4 h-4" />,
    },
    {
      id: "learning",
      label: "Learning",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: "networking",
      label: "Networking",
      icon: <Users className="w-4 h-4" />,
    },
  ];

  const trendingTopics = [
    "#ReactJS",
    "#DataScience",
    "#MachineLearning",
    "#WebDevelopment",
    "#UXDesign",
    "#Startup",
    "#TechCareers",
    "#Internship",
  ];

  const posts = [
    {
      id: 1,
      author: {
        name: "Sarah Chen",
        avatar: "/avatar1.jpg",
        title: "Software Engineer at Google",
        verified: true,
      },
      timestamp: "2 hours ago",
      content:
        "Just wrapped up an amazing hackathon at Stanford! Our team built an AI-powered study buddy that helps students create personalized learning plans. The experience reminded me why I love coding - it's all about solving real problems. 🚀\n\nSpecial thanks to my teammates: Alex, Maria, and David. We couldn't have done it without our diverse skill sets coming together!",
      type: "hackathons",
      image: "/hackathon-image.jpg",
      likes: 127,
      comments: 23,
      shares: 8,
      tags: ["#hackathon", "#AI", "#education", "#teamwork"],
    },
    {
      id: 2,
      author: {
        name: "Tech Career Hub",
        avatar: "/company-logo.jpg",
        title: "Career Development Platform",
        verified: true,
      },
      timestamp: "4 hours ago",
      content:
        "🔥 INDUSTRY UPDATE: The demand for full-stack developers has increased by 35% this quarter!\n\nTop skills in demand:\n• React/Next.js\n• Node.js\n• TypeScript\n• Cloud platforms (AWS, Azure)\n• Docker & Kubernetes\n\nAre you ready to level up your skills? Comment below with your current tech stack! 👇",
      type: "industry",
      likes: 342,
      comments: 87,
      shares: 156,
      tags: ["#techtrends", "#fullstack", "#careers"],
    },
    {
      id: 3,
      author: {
        name: "Marcus Johnson",
        avatar: "/avatar2.jpg",
        title: "CS Student at MIT",
        verified: false,
      },
      timestamp: "6 hours ago",
      content:
        "FROM ZERO TO HERO: My coding journey update! 📈\n\n6 months ago, I barely knew HTML. Today, I just got my first internship offer at a fintech startup! Here's what helped me:\n\n✅ Consistent daily practice (1-2 hours)\n✅ Building real projects (not just tutorials)\n✅ Contributing to open source\n✅ Networking with other developers\n✅ Never giving up when things got tough\n\nTo everyone just starting out - you've got this! The journey isn't easy, but it's so worth it. 💪",
      type: "success",
      likes: 892,
      comments: 156,
      shares: 234,
      tags: ["#codingjourney", "#internship", "#motivation"],
    },
    {
      id: 4,
      author: {
        name: "AI Learning Lab",
        avatar: "/ai-lab-logo.jpg",
        title: "Educational Platform",
        verified: true,
      },
      timestamp: "8 hours ago",
      content:
        "📚 FREE COURSE ALERT: Introduction to Machine Learning\n\nWe're launching a comprehensive ML course designed specifically for students! Here's what you'll learn:\n\n🎯 Week 1: Python basics & data manipulation\n🎯 Week 2: Statistics & probability fundamentals\n🎯 Week 3: Supervised learning algorithms\n🎯 Week 4: Deep learning with neural networks\n🎯 Week 5: Real-world project implementation\n\nEnrollment opens Monday. Who's ready to dive into AI? 🧠🤖",
      type: "learning",
      likes: 445,
      comments: 92,
      shares: 178,
      tags: ["#machinelearning", "#freecourse", "#AI", "#education"],
    },
  ];

  const filteredPosts =
    selectedFilter === "all"
      ? posts
      : posts.filter((post) => post.type === selectedFilter);

  const handleCreatePost = () => {
    if (postContent.trim()) {
      // Here you would typically send the post to your backend
      console.log("Creating post:", postContent);
      setPostContent("");
      setShowCreatePost(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <ModernNavigation currentPage="feed" />
      {/* <nav className="w-full px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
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
                DREATE
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search posts..." 
                className="pl-10 w-64"
              />
            </div>
            <Button 
              onClick={() => setShowCreatePost(!showCreatePost)}
              className="gradient-primary text-white border-0 hover:opacity-90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Post
            </Button>
          </div>
        </div>
      </nav> */}

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {filters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant={selectedFilter === filter.id ? "default" : "ghost"}
                    className={`w-full justify-start ${
                      selectedFilter === filter.id
                        ? "gradient-primary text-white border-0"
                        : "hover:bg-muted"
                    }`}
                    onClick={() => setSelectedFilter(filter.id)}
                  >
                    {filter.icon}
                    <span className="ml-2">{filter.label}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post Card */}
            {showCreatePost && (
              <Card className="border-2 border-purple-200 dark:border-purple-800">
                <CardHeader>
                  <CardTitle className="text-lg">Create a Post</CardTitle>
                  <CardDescription>
                    Share your thoughts with the community
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="What's on your mind?"
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Photo
                      </Button>
                      <Button variant="outline" size="sm">
                        <LinkIcon className="w-4 h-4 mr-2" />
                        Link
                      </Button>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        onClick={() => setShowCreatePost(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleCreatePost}
                        className="gradient-primary text-white border-0 hover:opacity-90"
                        disabled={!postContent.trim()}
                      >
                        Post
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Posts */}
            {filteredPosts.map((post) => (
              <Card key={post.id} className="hover-lift">
                <CardHeader className="pb-4">
                  <div className="flex items-start space-x-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={post.author.avatar} />
                      <AvatarFallback>
                        {post.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">{post.author.name}</h3>
                        {post.author.verified && (
                          <div className="w-4 h-4 gradient-primary rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {post.author.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {post.timestamp}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>

                  {post.image && (
                    <div className="rounded-xl overflow-hidden">
                      <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 flex items-center justify-center">
                        <ImageIcon className="w-12 h-12 text-muted-foreground" />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-red-500"
                      >
                        <Heart className="w-4 h-4 mr-2" />
                        {post.likes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-blue-500"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {post.comments}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-green-500"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        {post.shares}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Right Sidebar - Trending */}
          <div className="lg:col-span-1 space-y-6">
            {/* Trending Topics */}
            <Card className="top-24">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {trendingTopics.map((topic, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                  >
                    {topic}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Connections */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Suggested Connections
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    name: "Emma Watson",
                    title: "UX Designer",
                    mutualConnections: 12,
                  },
                  {
                    name: "David Kim",
                    title: "Data Scientist",
                    mutualConnections: 8,
                  },
                  {
                    name: "Lisa Zhang",
                    title: "Product Manager",
                    mutualConnections: 15,
                  },
                ].map((person, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>
                        {person.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{person.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {person.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {person.mutualConnections} mutual connections
                      </p>
                    </div>
                    <Button size="sm" variant="outline">
                      Connect
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <h4 className="font-medium text-sm">Tech Meetup</h4>
                  <p className="text-xs text-muted-foreground">
                    Tomorrow, 7:00 PM
                  </p>
                  <Badge variant="secondary" className="text-xs mt-1">
                    Virtual
                  </Badge>
                </div>
                <div className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <h4 className="font-medium text-sm">Career Fair</h4>
                  <p className="text-xs text-muted-foreground">
                    Friday, 10:00 AM
                  </p>
                  <Badge variant="secondary" className="text-xs mt-1">
                    In-person
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
