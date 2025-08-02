"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { QuickLinks } from "@/components/quick-links";
import {
  Target,
  Users,
  BookOpen,
  Calendar,
  Brain,
  Settings,
  Bell,
  Menu,
  X,
  Sun,
  Moon,
  Home,
  Network,
} from "lucide-react";
import Link from "next/link";

interface ModernNavigationProps {
  currentPage?: string;
}

export function ModernNavigation({ currentPage }: ModernNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifications] = useState(3);
  const { theme, setTheme } = useTheme();

  const quickLaunchItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <Home className="w-4 h-4" />,
      href: "/dashboard",
    },
    {
      id: "feed",
      label: "Feed",
      icon: <Users className="w-4 h-4" />,
      href: "/feed",
    },
    {
      id: "careers",
      label: "Careers",
      icon: <Target className="w-4 h-4" />,
      href: "/career-listing",
    },
    {
      id: "graph",
      label: "Graph",
      icon: <Network className="w-4 h-4" />,
      href: "/career-visualizer",
    },
    {
      id: "ai",
      label: "Ask AI",
      icon: <Brain className="w-4 h-4" />,
      href: "/ask-ai",
    },
    {
      id: "roadmap",
      label: "Roadmap",
      icon: <Calendar className="w-4 h-4" />,
      href: "/roadmap",
    },
  ];

  return (
    <nav className="w-full px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
            DREATE
          </span>
        </Link>

        <QuickLinks />
        {/* Desktop Navigation */}
        {/* <div className="hidden lg:flex items-center space-x-1">
          {quickLaunchItems.map((item) => (
            <Link key={item.id} href={item.href}>
              <Button
                variant={currentPage === item.id ? "default" : "ghost"}
                size="sm"
                className={`transition-all duration-200 ${
                  currentPage === item.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-secondary'
                }`}
              >
                {item.icon}
                <span className="ml-2 hidden xl:inline">{item.label}</span>
              </Button>
            </Link>
          ))}
        </div> */}

        {/* Right Side */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="hover:bg-secondary"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            className="relative hover:bg-secondary"
          >
            <Bell className="w-4 h-4" />
            {notifications > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 bg-primary text-primary-foreground text-xs flex items-center justify-center rounded-full">
                {notifications}
              </Badge>
            )}
          </Button>

          {/* Profile */}
          <Link href="/profile">
            <Avatar className="w-8 h-8 hover:scale-105 transition-transform cursor-pointer ring-2 ring-primary/20">
              <AvatarImage src="/avatar.jpg" />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                JD
              </AvatarFallback>
            </Avatar>
          </Link>

          {/* Settings */}
          <Link href="/settings">
            <Button variant="ghost" size="sm" className="hover:bg-secondary">
              <Settings className="w-4 h-4" />
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden hover:bg-secondary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="lg:hidden mt-4 p-4 bg-card rounded-lg border border-border shadow-lg animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2">
            {quickLaunchItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                <Button
                  variant={currentPage === item.id ? "default" : "ghost"}
                  className="w-full justify-start"
                >
                  {item.icon}
                  <span className="ml-2">{item.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
