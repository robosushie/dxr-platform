"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Target,
  Users,
  BookOpen,
  Calendar,
  Brain,
  Trophy,
  Settings,
  Bell,
  Search,
  Zap,
  Star,
  Menu,
  X
} from "lucide-react";
import Link from "next/link";

interface GameNavigationProps {
  currentPage?: string;
}

export function GameNavigation({ currentPage }: GameNavigationProps) {
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);
  const [notifications] = useState(3);
  const [userLevel] = useState(7);
  const [userXP] = useState(2840);
  const [userMaxXP] = useState(3200);

  const quickLaunchItems = [
    { 
      id: "feed", 
      label: "Feed", 
      icon: <Users className="w-4 h-4" />, 
      href: "/feed",
      color: "gradient-primary"
    },
    { 
      id: "careers", 
      label: "Careers", 
      icon: <Target className="w-4 h-4" />, 
      href: "/career-visualizer",
      color: "gradient-accent"
    },
    { 
      id: "graph", 
      label: "Universe", 
      icon: <Target className="w-4 h-4" />, 
      href: "/career-graph",
      color: "gradient-neon"
    },
    { 
      id: "ai", 
      label: "Ask AI", 
      icon: <Brain className="w-4 h-4" />, 
      href: "/ask-ai",
      color: "gradient-cyber"
    },
    { 
      id: "roadmap", 
      label: "Roadmap", 
      icon: <Calendar className="w-4 h-4" />, 
      href: "/roadmap",
      color: "gradient-secondary"
    },
    { 
      id: "learn", 
      label: "Learn", 
      icon: <BookOpen className="w-4 h-4" />, 
      href: "/courses",
      color: "gradient-success"
    }
  ];

  const xpPercentage = (userXP / userMaxXP) * 100;

  return (
    <nav className="w-full px-6 py-4 bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 gradient-gaming rounded-xl flex items-center justify-center glow-effect group-hover:scale-110 transition-transform">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            DREATE
          </span>
        </Link>

        {/* Quick Launch Menu */}
        <div className="flex items-center space-x-2">
          {/* Desktop Quick Launch */}
          <div className="hidden lg:flex items-center space-x-2">
            {quickLaunchItems.map((item) => (
              <Link key={item.id} href={item.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`quick-launch text-white hover:text-white hover:bg-white/20 transition-all duration-300 ${
                    currentPage === item.id ? 'bg-white/20 glow-effect' : ''
                  }`}
                >
                  <div className={`w-6 h-6 ${item.color} rounded-lg flex items-center justify-center mr-2`}>
                    {item.icon}
                  </div>
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-white/20"
            onClick={() => setIsQuickMenuOpen(!isQuickMenuOpen)}
          >
            {isQuickMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="hidden md:flex quick-launch px-3 py-2 items-center space-x-2">
            <Search className="w-4 h-4 text-white/70" />
            <input 
              type="text"
              placeholder="Search anything..."
              className="bg-transparent border-0 outline-0 text-white placeholder-white/50 w-32 lg:w-48"
            />
          </div>

          {/* XP Bar */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="text-right">
              <div className="level-badge">
                <Star className="w-3 h-3 mr-1" />
                Level {userLevel}
              </div>
              <div className="w-24 bg-black/40 rounded-full h-2 mt-1">
                <div 
                  className="xp-bar h-full rounded-full transition-all duration-500"
                  style={{ width: `${xpPercentage}%` }}
                />
              </div>
              <div className="text-xs text-white/60 mt-1">
                {userXP}/{userMaxXP} XP
              </div>
            </div>
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative text-white hover:bg-white/20">
            <Bell className="w-5 h-5" />
            {notifications > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 bg-red-500 text-white text-xs flex items-center justify-center rounded-full">
                {notifications}
              </Badge>
            )}
          </Button>

          {/* Profile */}
          <Link href="/profile">
            <Avatar className="w-8 h-8 hover:scale-110 transition-transform cursor-pointer ring-2 ring-purple-400/50">
              <AvatarImage src="/avatar.jpg" />
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                JD
              </AvatarFallback>
            </Avatar>
          </Link>

          {/* Settings */}
          <Link href="/settings">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Quick Launch Menu */}
      {isQuickMenuOpen && (
        <div className="lg:hidden mt-4 p-4 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 slide-up">
          <div className="grid grid-cols-2 gap-3">
            {quickLaunchItems.map((item) => (
              <Link key={item.id} href={item.href} onClick={() => setIsQuickMenuOpen(false)}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-white hover:bg-white/20 quick-launch"
                >
                  <div className={`w-6 h-6 ${item.color} rounded-lg flex items-center justify-center mr-3`}>
                    {item.icon}
                  </div>
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
          
          {/* Mobile XP Display */}
          <div className="mt-4 p-3 bg-black/20 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="level-badge">
                <Star className="w-3 h-3 mr-1" />
                Level {userLevel}
              </div>
              <span className="text-xs text-white/60">
                {userXP}/{userMaxXP} XP
              </span>
            </div>
            <div className="w-full bg-black/40 rounded-full h-2">
              <div 
                className="xp-bar h-full rounded-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}