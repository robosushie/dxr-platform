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
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ProgressRing } from "@/components/ui/progress-ring";
import { ModernNavigation } from "@/components/navigation/ModernNavigation";
import { QuickLinks } from "@/components/quick-links";
import {
  Search,
  Filter,
  MapPin,
  DollarSign,
  TrendingUp,
  Users,
  Star,
  ArrowLeft,
  ExternalLink,
  Building,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function CareerListingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedExperience, setSelectedExperience] = useState("all");
  const [salaryRange, setSalaryRange] = useState([50000, 200000]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState("all");

  const industries = [
    { value: "all", label: "All Industries" },
    { value: "tech", label: "Technology" },
    { value: "finance", label: "Finance" },
    { value: "healthcare", label: "Healthcare" },
    { value: "education", label: "Education" },
    { value: "consulting", label: "Consulting" },
    { value: "startup", label: "Startup" },
  ];

  const experienceLevels = [
    { value: "all", label: "All Levels" },
    { value: "entry", label: "Entry Level (0-2 years)" },
    { value: "mid", label: "Mid Level (3-5 years)" },
    { value: "senior", label: "Senior Level (5+ years)" },
  ];

  const locations = [
    { value: "all", label: "All Locations" },
    { value: "san-francisco", label: "San Francisco, CA" },
    { value: "new-york", label: "New York, NY" },
    { value: "seattle", label: "Seattle, WA" },
    { value: "austin", label: "Austin, TX" },
    { value: "remote", label: "Remote" },
  ];

  const allSkills = [
    "React",
    "JavaScript",
    "Python",
    "Java",
    "TypeScript",
    "Node.js",
    "SQL",
    "AWS",
    "Docker",
    "Kubernetes",
    "Machine Learning",
    "Data Analysis",
    "UI/UX Design",
    "Product Management",
    "Agile",
    "Git",
    "MongoDB",
    "PostgreSQL",
  ];

  const careerPaths = [
    {
      id: 1,
      title: "Software Engineer",
      company: "Google",
      industry: "tech",
      experience: "entry",
      location: "San Francisco, CA",
      salaryMin: 120000,
      salaryMax: 180000,
      match: 92,
      description:
        "Build scalable web applications and work on cutting-edge technologies that impact billions of users worldwide.",
      requiredSkills: ["JavaScript", "React", "Node.js", "SQL", "Git"],
      preferredSkills: ["TypeScript", "AWS", "Docker"],
      growth: "High",
      demand: "Very High",
      remote: false,
      benefits: ["Health Insurance", "401k", "Stock Options", "Free Meals"],
      rating: 4.8,
    },
    {
      id: 2,
      title: "Data Scientist",
      company: "Netflix",
      industry: "tech",
      experience: "mid",
      location: "Remote",
      salaryMin: 130000,
      salaryMax: 200000,
      match: 87,
      description:
        "Analyze user behavior data to improve recommendation algorithms and drive business insights.",
      requiredSkills: ["Python", "Machine Learning", "SQL", "Data Analysis"],
      preferredSkills: ["TensorFlow", "AWS", "R", "Statistics"],
      growth: "Very High",
      demand: "High",
      remote: true,
      benefits: ["Unlimited PTO", "Health Insurance", "Learning Budget"],
      rating: 4.6,
    },
    {
      id: 3,
      title: "Product Manager",
      company: "Stripe",
      industry: "finance",
      experience: "mid",
      location: "San Francisco, CA",
      salaryMin: 140000,
      salaryMax: 220000,
      match: 78,
      description:
        "Lead product strategy and work cross-functionally to build financial infrastructure for the internet.",
      requiredSkills: ["Product Management", "Agile", "Data Analysis"],
      preferredSkills: ["SQL", "UI/UX Design", "Market Research"],
      growth: "High",
      demand: "High",
      remote: false,
      benefits: ["Equity", "Health Insurance", "Professional Development"],
      rating: 4.7,
    },
    {
      id: 4,
      title: "UX Designer",
      company: "Figma",
      industry: "tech",
      experience: "entry",
      location: "New York, NY",
      salaryMin: 90000,
      salaryMax: 130000,
      match: 85,
      description:
        "Design intuitive user experiences for collaborative design tools used by millions of designers worldwide.",
      requiredSkills: ["UI/UX Design", "Figma", "User Research"],
      preferredSkills: ["Prototyping", "Design Systems", "Accessibility"],
      growth: "High",
      demand: "High",
      remote: true,
      benefits: ["Design Tools Budget", "Health Insurance", "Flexible Hours"],
      rating: 4.9,
    },
    {
      id: 5,
      title: "DevOps Engineer",
      company: "Docker",
      industry: "tech",
      experience: "senior",
      location: "Seattle, WA",
      salaryMin: 150000,
      salaryMax: 250000,
      match: 74,
      description:
        "Build and maintain infrastructure that powers containerization technology for developers worldwide.",
      requiredSkills: ["Docker", "Kubernetes", "AWS", "Linux"],
      preferredSkills: ["Terraform", "Monitoring", "Security"],
      growth: "Very High",
      demand: "Very High",
      remote: true,
      benefits: ["Stock Options", "Health Insurance", "Conference Budget"],
      rating: 4.5,
    },
    {
      id: 6,
      title: "Machine Learning Engineer",
      company: "OpenAI",
      industry: "tech",
      experience: "mid",
      location: "San Francisco, CA",
      salaryMin: 180000,
      salaryMax: 300000,
      match: 89,
      description:
        "Develop and deploy large-scale machine learning models that advance artificial intelligence research.",
      requiredSkills: ["Python", "Machine Learning", "TensorFlow", "PyTorch"],
      preferredSkills: ["Deep Learning", "MLOps", "Research"],
      growth: "Extremely High",
      demand: "Extremely High",
      remote: false,
      benefits: ["Research Time", "GPU Access", "Health Insurance", "Equity"],
      rating: 4.8,
    },
  ];

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const filteredCareers = careerPaths.filter((career) => {
    const matchesSearch =
      career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry =
      selectedIndustry === "all" || career.industry === selectedIndustry;
    const matchesExperience =
      selectedExperience === "all" || career.experience === selectedExperience;
    const matchesSalary =
      career.salaryMin >= salaryRange[0] && career.salaryMax <= salaryRange[1];
    const matchesLocation =
      selectedLocation === "all" ||
      career.location
        .toLowerCase()
        .includes(selectedLocation.replace("-", " ")) ||
      (selectedLocation === "remote" && career.remote);

    return (
      matchesSearch &&
      matchesIndustry &&
      matchesExperience &&
      matchesSalary &&
      matchesLocation
    );
  });

  const getMatchColor = (match: number) => {
    if (match >= 90) return "text-green-600";
    if (match >= 80) return "text-blue-600";
    if (match >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getGrowthBadgeColor = (growth: string) => {
    switch (growth) {
      case "Extremely High":
        return "gradient-success";
      case "Very High":
        return "gradient-primary";
      case "High":
        return "gradient-accent";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <ModernNavigation currentPage="careers" />

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </CardTitle>
                <CardDescription>Refine your career search</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Search</label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Role or company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Industry */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Industry</label>
                  <Select
                    value={selectedIndustry}
                    onValueChange={setSelectedIndustry}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry.value} value={industry.value}>
                          {industry.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Experience Level */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Experience Level
                  </label>
                  <Select
                    value={selectedExperience}
                    onValueChange={setSelectedExperience}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Select
                    value={selectedLocation}
                    onValueChange={setSelectedLocation}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location.value} value={location.value}>
                          {location.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Salary Range */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">
                    Salary Range: ${salaryRange[0].toLocaleString()} - $
                    {salaryRange[1].toLocaleString()}
                  </label>
                  <Slider
                    value={salaryRange}
                    onValueChange={setSalaryRange}
                    max={300000}
                    min={40000}
                    step={10000}
                    className="w-full"
                  />
                </div>

                {/* Skills */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Skills</label>
                  <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                    {allSkills.map((skill) => (
                      <div key={skill} className="flex items-center space-x-2">
                        <Checkbox
                          id={skill}
                          checked={selectedSkills.includes(skill)}
                          onCheckedChange={() => handleSkillToggle(skill)}
                        />
                        <label htmlFor={skill} className="text-sm">
                          {skill}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Career Cards */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Career Opportunities</h2>
              <p className="text-muted-foreground">
                Found {filteredCareers.length} matching career paths
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCareers.map((career) => (
                <Card key={career.id} className="hover-lift group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">
                          {career.title}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mb-2">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">
                            {career.company}
                          </span>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 text-yellow-500 fill-current" />
                            <span className="text-xs text-muted-foreground ml-1">
                              {career.rating}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {career.location}
                          </div>
                          {career.remote && (
                            <Badge variant="secondary" className="text-xs">
                              Remote
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-center">
                        <ProgressRing
                          percentage={career.match}
                          size={60}
                          strokeWidth={4}
                        >
                          <div className="text-center">
                            <div
                              className={`text-lg font-bold ${getMatchColor(
                                career.match
                              )}`}
                            >
                              {career.match}%
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Match
                            </div>
                          </div>
                        </ProgressRing>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {career.description}
                    </p>

                    {/* Salary */}
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm font-medium">
                          ${career.salaryMin.toLocaleString()} - $
                          {career.salaryMax.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          className={`${getGrowthBadgeColor(
                            career.growth
                          )} text-white text-xs`}
                        >
                          {career.growth} Growth
                        </Badge>
                      </div>
                    </div>

                    {/* Required Skills */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Required Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {career.requiredSkills.map((skill, index) => (
                          <Badge key={index} className="skill-tag-blue text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Preferred Skills */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Preferred Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {career.preferredSkills.map((skill, index) => (
                          <Badge
                            key={index}
                            className="skill-tag-green text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Benefits Preview */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Benefits</h4>
                      <div className="flex flex-wrap gap-1">
                        {career.benefits.slice(0, 3).map((benefit, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {benefit}
                          </Badge>
                        ))}
                        {career.benefits.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{career.benefits.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-4 border-t">
                      <Button className="flex-1 gradient-primary text-white border-0 hover:opacity-90">
                        Explore Path
                        <ExternalLink className="w-3 h-3 ml-2" />
                      </Button>
                      <Button variant="outline" size="sm">
                        Save
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredCareers.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No careers found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filters to see more career opportunities.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
