"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    academicYear: "",
    fieldOfStudy: "",
    university: "",
    
    // Step 2
    careerInterests: [] as string[],
    learningPreference: "",
    timeCommitment: "",
  });
  
  const router = useRouter();

  const careerOptions = [
    "Software Engineering", "Data Science", "Product Management", "UX/UI Design",
    "Marketing", "Finance", "Consulting", "Cybersecurity", "AI/ML Engineer",
    "DevOps", "Mobile Development", "Web Development", "Business Analysis",
    "Project Management", "Sales", "Research", "Entrepreneurship"
  ];

  const handleCareerInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      careerInterests: prev.careerInterests.includes(interest)
        ? prev.careerInterests.filter(i => i !== interest)
        : [...prev.careerInterests, interest]
    }));
  };

  const handleNext = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStep1Valid = formData.academicYear && formData.fieldOfStudy && formData.university;
  const isStep2Valid = formData.careerInterests.length > 0 && formData.learningPreference && formData.timeCommitment;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                DREATE
              </span>
            </div>
            
            <div className="space-y-2">
              <Progress value={(currentStep / 2) * 100} className="w-full h-2" />
              <p className="text-sm text-muted-foreground">Step {currentStep} of 2</p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <CardTitle className="text-2xl font-bold mb-2">Academic Information</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Tell us about your educational background
                  </CardDescription>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="university">University/Institution</Label>
                    <Input
                      id="university"
                      placeholder="e.g., Stanford University"
                      value={formData.university}
                      onChange={(e) => setFormData({...formData, university: e.target.value})}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="academicYear">Academic Year</Label>
                    <Select onValueChange={(value) => setFormData({...formData, academicYear: value})}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your current year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="freshman">Freshman (1st Year)</SelectItem>
                        <SelectItem value="sophomore">Sophomore (2nd Year)</SelectItem>
                        <SelectItem value="junior">Junior (3rd Year)</SelectItem>
                        <SelectItem value="senior">Senior (4th Year)</SelectItem>
                        <SelectItem value="graduate">Graduate Student</SelectItem>
                        <SelectItem value="phd">PhD Student</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fieldOfStudy">Field of Study</Label>
                    <Select onValueChange={(value) => setFormData({...formData, fieldOfStudy: value})}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your major/field" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="computer-science">Computer Science</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="data-science">Data Science</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="psychology">Psychology</SelectItem>
                        <SelectItem value="mathematics">Mathematics</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <CardTitle className="text-2xl font-bold mb-2">Career Preferences</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Help us personalize your experience
                  </CardDescription>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label>Career Interests (Select 2-5)</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {careerOptions.map((option) => (
                        <Badge
                          key={option}
                          variant={formData.careerInterests.includes(option) ? "default" : "secondary"}
                          className={`cursor-pointer py-2 px-3 text-center justify-center hover:opacity-80 ${
                            formData.careerInterests.includes(option) 
                              ? "gradient-primary text-white" 
                              : "hover:bg-secondary"
                          }`}
                          onClick={() => handleCareerInterestToggle(option)}
                        >
                          {option}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Selected: {formData.careerInterests.length}/5
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Learning Preference</Label>
                    <Select onValueChange={(value) => setFormData({...formData, learningPreference: value})}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="How do you prefer to learn?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="video">Video Courses</SelectItem>
                        <SelectItem value="reading">Reading & Articles</SelectItem>
                        <SelectItem value="hands-on">Hands-on Projects</SelectItem>
                        <SelectItem value="interactive">Interactive Lessons</SelectItem>
                        <SelectItem value="mixed">Mixed Approach</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Time Commitment</Label>
                    <Select onValueChange={(value) => setFormData({...formData, timeCommitment: value})}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="How much time can you dedicate?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-2">1-2 hours per week</SelectItem>
                        <SelectItem value="3-5">3-5 hours per week</SelectItem>
                        <SelectItem value="6-10">6-10 hours per week</SelectItem>
                        <SelectItem value="10+">10+ hours per week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-6 border-t">
              {currentStep > 1 ? (
                <Button variant="outline" onClick={handleBack} className="flex items-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              ) : (
                <div />
              )}

              <Button
                onClick={handleNext}
                disabled={currentStep === 1 ? !isStep1Valid : !isStep2Valid}
                className="gradient-primary text-white border-0 hover:opacity-90 flex items-center"
              >
                {currentStep === 2 ? (
                  <>
                    Complete Setup
                    <CheckCircle2 className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}