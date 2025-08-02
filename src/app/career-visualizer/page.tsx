"use client";

import { useState, useCallback, useMemo } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
  Node,
  Edge,
  Connection,
  BackgroundVariant,
} from "@xyflow/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernNavigation } from "@/components/navigation/ModernNavigation";
import { QuickLinks } from "@/components/quick-links";
import {
  Search,
  Filter,
  ArrowLeft,
  Target,
  Building,
  Users,
  Lightbulb,
  Layers,
  Zap,
  Network,
} from "lucide-react";
import Link from "next/link";

// Custom node component for career positions
const CareerNode = ({ data }: { data: any }) => {
  const {
    role,
    company,
    salary,
    match,
    skills,
    nodeType,
    description,
    requirements,
  } = data;

  const getNodeStyle = () => {
    switch (nodeType) {
      case "role":
        return "bg-slate-50 dark:bg-slate-700 border-blue-200 dark:border-blue-400";
      case "company":
        return "bg-slate-50 dark:bg-slate-700 border-cyan-200 dark:border-cyan-400";
      case "skill":
        return "bg-slate-50 dark:bg-slate-700 border-green-200 dark:border-green-400";
      default:
        return "bg-slate-50 dark:bg-slate-700 border-blue-200 dark:border-blue-400";
    }
  };

  const getIcon = () => {
    switch (nodeType) {
      case "role":
        return <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case "company":
        return (
          <Building className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
        );
      case "skill":
        return (
          <Lightbulb className="w-4 h-4 text-green-600 dark:text-green-400" />
        );
      default:
        return <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
    }
  };

  const getTextColor = () => {
    switch (nodeType) {
      case "role":
        return "text-blue-900 dark:text-blue-100";
      case "company":
        return "text-cyan-900 dark:text-cyan-100";
      case "skill":
        return "text-green-900 dark:text-green-100";
      default:
        return "text-blue-900 dark:text-blue-100";
    }
  };

  return (
    <div
      className={`${getNodeStyle()} rounded-xl p-4 shadow-lg min-w-[220px] border-2 backdrop-blur-sm`}
    >
      <div className="flex items-center space-x-2 mb-2">
        {getIcon()}
        <h3 className={`font-semibold text-sm ${getTextColor()}`}>
          {role || company || skills}
        </h3>
      </div>
      {description && (
        <p className="text-xs text-slate-600 dark:text-slate-300 mb-2 line-clamp-2">
          {description}
        </p>
      )}
      {company && nodeType === "role" && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
          {company}
        </p>
      )}
      {salary && (
        <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
          ${salary.toLocaleString()}
        </p>
      )}
      {requirements && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {requirements} required
        </p>
      )}
      {match && (
        <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs mt-2 border-0">
          {match}% match
        </Badge>
      )}
    </div>
  );
};

const nodeTypes = {
  career: CareerNode,
};

export default function CareerVisualizerPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("skills");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Sample data for career graph with better relationships
  const initialNodes: Node[] = [
    // Role nodes
    {
      id: "1",
      type: "career",
      position: { x: 400, y: 50 },
      data: {
        role: "Software Engineer",
        company: "Google",
        salary: 150000,
        match: 92,
        description: "Build scalable web applications and services",
        requirements: "2-4 years",
        nodeType: "role",
      },
    },
    {
      id: "2",
      type: "career",
      position: { x: 700, y: 50 },
      data: {
        role: "Data Scientist",
        company: "Netflix",
        salary: 165000,
        match: 87,
        description: "Analyze user data and build ML models",
        requirements: "3-5 years",
        nodeType: "role",
      },
    },
    {
      id: "3",
      type: "career",
      position: { x: 1000, y: 50 },
      data: {
        role: "Product Manager",
        company: "Stripe",
        salary: 180000,
        match: 78,
        description: "Lead product strategy and roadmap",
        requirements: "4-6 years",
        nodeType: "role",
      },
    },
    {
      id: "4",
      type: "career",
      position: { x: 100, y: 50 },
      data: {
        role: "UX Designer",
        company: "Figma",
        salary: 110000,
        match: 85,
        description: "Design user experiences and interfaces",
        requirements: "2-4 years",
        nodeType: "role",
      },
    },
    // Company nodes
    {
      id: "5",
      type: "career",
      position: { x: 400, y: 250 },
      data: {
        company: "Google",
        description: "Technology leader in search, cloud, and AI",
        requirements: "Multiple openings",
        nodeType: "company",
      },
    },
    {
      id: "6",
      type: "career",
      position: { x: 700, y: 250 },
      data: {
        company: "Netflix",
        description: "Global streaming and entertainment platform",
        requirements: "Data-driven culture",
        nodeType: "company",
      },
    },
    {
      id: "7",
      type: "career",
      position: { x: 1000, y: 250 },
      data: {
        company: "Stripe",
        description: "Financial infrastructure for the internet",
        requirements: "Fast-growing fintech",
        nodeType: "company",
      },
    },
    {
      id: "8",
      type: "career",
      position: { x: 100, y: 250 },
      data: {
        company: "Figma",
        description: "Collaborative design platform",
        requirements: "Design-focused company",
        nodeType: "company",
      },
    },
    // Core Skill nodes
    {
      id: "9",
      type: "career",
      position: { x: 200, y: 450 },
      data: {
        skills: "JavaScript",
        description: "Frontend and backend development",
        requirements: "Essential for web dev",
        nodeType: "skill",
      },
    },
    {
      id: "10",
      type: "career",
      position: { x: 400, y: 450 },
      data: {
        skills: "Python",
        description: "Data science and backend development",
        requirements: "Versatile programming",
        nodeType: "skill",
      },
    },
    {
      id: "11",
      type: "career",
      position: { x: 600, y: 450 },
      data: {
        skills: "Machine Learning",
        description: "AI and predictive modeling",
        requirements: "Math and statistics",
        nodeType: "skill",
      },
    },
    {
      id: "12",
      type: "career",
      position: { x: 800, y: 450 },
      data: {
        skills: "Product Strategy",
        description: "Market analysis and roadmapping",
        requirements: "Business acumen",
        nodeType: "skill",
      },
    },
    {
      id: "13",
      type: "career",
      position: { x: 1000, y: 450 },
      data: {
        skills: "UI/UX Design",
        description: "User interface and experience design",
        requirements: "Design thinking",
        nodeType: "skill",
      },
    },
    // Additional skill nodes for better connections
    {
      id: "14",
      type: "career",
      position: { x: 300, y: 600 },
      data: {
        skills: "React",
        description: "Component-based UI library",
        requirements: "JavaScript foundation",
        nodeType: "skill",
      },
    },
    {
      id: "15",
      type: "career",
      position: { x: 500, y: 600 },
      data: {
        skills: "SQL",
        description: "Database querying and management",
        requirements: "Data manipulation",
        nodeType: "skill",
      },
    },
    {
      id: "16",
      type: "career",
      position: { x: 700, y: 600 },
      data: {
        skills: "Data Analysis",
        description: "Statistical analysis and insights",
        requirements: "Analytical thinking",
        nodeType: "skill",
      },
    },
  ];

  const initialEdges: Edge[] = [
    // Role to Company connections (blue)
    {
      id: "e1-5",
      source: "1",
      target: "5",
      type: "smoothstep",
      style: { stroke: "#3b82f6", strokeWidth: 2 },
    },
    {
      id: "e2-6",
      source: "2",
      target: "6",
      type: "smoothstep",
      style: { stroke: "#3b82f6", strokeWidth: 2 },
    },
    {
      id: "e3-7",
      source: "3",
      target: "7",
      type: "smoothstep",
      style: { stroke: "#3b82f6", strokeWidth: 2 },
    },
    {
      id: "e4-8",
      source: "4",
      target: "8",
      type: "smoothstep",
      style: { stroke: "#3b82f6", strokeWidth: 2 },
    },

    // Software Engineer (Role 1) to Skills
    {
      id: "e1-9",
      source: "1",
      target: "9",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // JavaScript
    {
      id: "e1-14",
      source: "1",
      target: "14",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // React
    {
      id: "e1-10",
      source: "1",
      target: "10",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 1.5 },
    }, // Python (optional)

    // Data Scientist (Role 2) to Skills
    {
      id: "e2-10",
      source: "2",
      target: "10",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // Python
    {
      id: "e2-11",
      source: "2",
      target: "11",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // Machine Learning
    {
      id: "e2-15",
      source: "2",
      target: "15",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // SQL
    {
      id: "e2-16",
      source: "2",
      target: "16",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // Data Analysis

    // Product Manager (Role 3) to Skills
    {
      id: "e3-12",
      source: "3",
      target: "12",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // Product Strategy
    {
      id: "e3-16",
      source: "3",
      target: "16",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 1.5 },
    }, // Data Analysis (helpful)
    {
      id: "e3-13",
      source: "3",
      target: "13",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 1.5 },
    }, // UI/UX (helpful)

    // UX Designer (Role 4) to Skills
    {
      id: "e4-13",
      source: "4",
      target: "13",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 2 },
    }, // UI/UX Design
    {
      id: "e4-9",
      source: "4",
      target: "9",
      type: "smoothstep",
      style: { stroke: "#10b981", strokeWidth: 1.5 },
    }, // JavaScript (helpful)

    // Skill dependencies and relationships (orange dashed lines)
    {
      id: "e9-14",
      source: "9",
      target: "14",
      type: "smoothstep",
      style: { stroke: "#f59e0b", strokeWidth: 1.5, strokeDasharray: "5,5" },
    }, // JavaScript → React
    {
      id: "e10-11",
      source: "10",
      target: "11",
      type: "smoothstep",
      style: { stroke: "#f59e0b", strokeWidth: 1.5, strokeDasharray: "5,5" },
    }, // Python → ML
    {
      id: "e11-16",
      source: "11",
      target: "16",
      type: "smoothstep",
      style: { stroke: "#f59e0b", strokeWidth: 1.5, strokeDasharray: "5,5" },
    }, // ML → Data Analysis
    {
      id: "e15-16",
      source: "15",
      target: "16",
      type: "smoothstep",
      style: { stroke: "#f59e0b", strokeWidth: 1.5, strokeDasharray: "5,5" },
    }, // SQL → Data Analysis

    // Cross-role skill sharing (purple dotted lines)
    {
      id: "e1-2-python",
      source: "1",
      target: "2",
      type: "smoothstep",
      style: { stroke: "#8b5cf6", strokeWidth: 1, strokeDasharray: "2,4" },
      label: "Python",
    },
    {
      id: "e2-3-data",
      source: "2",
      target: "3",
      type: "smoothstep",
      style: { stroke: "#8b5cf6", strokeWidth: 1, strokeDasharray: "2,4" },
      label: "Data Skills",
    },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const filteredNodes = useMemo(() => {
    if (!searchTerm) return nodes;
    return nodes.filter(
      (node) =>
        node.data.role
          ?.toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        node.data.company
          ?.toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        node.data.skills
          ?.toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
    );
  }, [nodes, searchTerm]);

  const handleViewModeChange = (mode: string) => {
    setViewMode(mode);
    // You could implement different layouts based on view mode here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <ModernNavigation currentPage="graph" />

      {/* Controls Panel */}
      <div className="p-6">
        <Card className="mb-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl flex items-center">
              <Network className="w-5 h-5 mr-2" />
              Career Network Visualization
            </CardTitle>
            <CardDescription>
              Explore career paths through interconnected roles, companies, and
              skills
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-4">
                <Tabs value={viewMode} onValueChange={handleViewModeChange}>
                  <TabsList>
                    <TabsTrigger value="skills">By Skills</TabsTrigger>
                    <TabsTrigger value="companies">By Companies</TabsTrigger>
                    <TabsTrigger value="roles">By Roles</TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="flex items-center space-x-2">
                  <Badge className="bg-primary/10 text-primary">
                    <Target className="w-3 h-3 mr-1" />
                    Roles
                  </Badge>
                  <Badge className="bg-secondary/10 text-blue-600">
                    <Building className="w-3 h-3 mr-1" />
                    Companies
                  </Badge>
                  <Badge className="bg-accent/10 text-green-600">
                    <Lightbulb className="w-3 h-3 mr-1" />
                    Skills
                  </Badge>
                </div>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search careers, companies, skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* React Flow Graph */}
        <Card className="h-[600px]">
          <CardContent className="p-0 h-full">
            <ReactFlow
              nodes={filteredNodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              fitView
              attributionPosition="bottom-left"
            >
              <Panel position="top-left">
                <div className="bg-background/90 backdrop-blur-sm p-4 rounded-lg border shadow-sm">
                  <div className="text-sm font-medium mb-3">Legend</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded bg-slate-50 dark:bg-slate-700 border-2 border-blue-200 dark:border-blue-400"></div>
                      <span>Career Roles</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded bg-slate-50 dark:bg-slate-700 border-2 border-cyan-200 dark:border-cyan-400"></div>
                      <span>Companies</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded bg-slate-50 dark:bg-slate-700 border-2 border-green-200 dark:border-green-400"></div>
                      <span>Skills</span>
                    </div>
                    <div className="mt-3 pt-2 border-t border-border/50">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-6 h-0.5 bg-blue-500"></div>
                        <span>Employment</span>
                      </div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-6 h-0.5 bg-green-500"></div>
                        <span>Required Skills</span>
                      </div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div
                          className="w-6 h-0.5 bg-orange-500"
                          style={{ borderTop: "1px dashed" }}
                        ></div>
                        <span>Prerequisites</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-6 h-0.5 bg-purple-500"
                          style={{ borderTop: "1px dotted" }}
                        ></div>
                        <span>Transitions</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Panel>

              <Panel position="bottom-right">
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Layers className="w-4 h-4 mr-2" />
                    Expand Network
                  </Button>
                  <Button size="sm" variant="outline">
                    <Zap className="w-4 h-4 mr-2" />
                    AI Suggestions
                  </Button>
                </div>
              </Panel>

              <MiniMap
                nodeColor={(node) => {
                  switch (node.data.nodeType) {
                    case "role":
                      return "#3b82f6";
                    case "company":
                      return "#06b6d4";
                    case "skill":
                      return "#10b981";
                    default:
                      return "#3b82f6";
                  }
                }}
                position="bottom-left"
                className="bg-background/80 backdrop-blur-sm rounded-lg border"
              />
              <Controls position="top-right" />
              <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
            </ReactFlow>
          </CardContent>
        </Card>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <Card className="hover-lift">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Explore Paths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Click on any role to see detailed career progression paths and
                requirements.
              </p>
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-lift">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Building className="w-5 h-5 mr-2 text-cyan-600" />
                Company Networks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Discover how companies are connected through shared skills and
                career transitions.
              </p>
              <Button variant="outline" size="sm">
                Explore
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-lift">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Lightbulb className="w-5 h-5 mr-2 text-green-600" />
                Skill Mapping
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                See which skills are most valuable across different roles and
                industries.
              </p>
              <Button variant="outline" size="sm">
                Analyze
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
