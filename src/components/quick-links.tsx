"use client";

import { Button } from "@/components/ui/button";
import {
  Home,
  Users,
  Target,
  Network,
  Brain,
  Calendar,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const quickLinks = [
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

export function QuickLinks() {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-6 py-2">
        <div className="flex items-center space-x-1 overflow-x-auto">
          {quickLinks.map((link, index) => (
            <div key={link.id} className="flex items-center">
              <Link href={link.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 whitespace-nowrap cursor-pointer"
                >
                  {link.icon}
                  <span className="ml-2">{link.label}</span>
                </Button>
              </Link>
              {index < quickLinks.length - 1 && (
                <ChevronRight className="w-3 h-3 text-muted-foreground/50 mx-1" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
