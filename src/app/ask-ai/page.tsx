"use client";

import { useState, useRef } from "react";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Send,
  Paperclip,
  FileText,
  Image as ImageIcon,
  Mic,
  ArrowLeft,
  Brain,
  Sparkles,
  Clock,
  Download,
  X,
} from "lucide-react";
import Link from "next/link";
import { ModernNavigation } from "@/components/navigation/ModernNavigation";

interface Message {
  id: number;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  attachments?: {
    name: string;
    type: string;
    size: string;
  }[];
}

interface Conversation {
  id: number;
  title: string;
  lastMessage: string;
  timestamp: Date;
}

export default function AskAIPage() {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content:
        "Hello! I'm your AI career assistant. I can help you with career advice, resume reviews, interview preparation, skill development, and much more. What would you like to know?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: 1,
      title: "Career Advice Session",
      lastMessage: "Hello! I'm your AI career assistant...",
      timestamp: new Date(),
    },
    {
      id: 2,
      title: "Resume Review",
      lastMessage: "Your resume looks good overall...",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: 3,
      title: "Interview Preparation",
      lastMessage: "Let's practice some common interview questions...",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
  ]);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quickPrompts = [
    "Review my resume",
    "Practice interview questions",
    "Career path advice",
    "Skill development plan",
    "Salary negotiation tips",
    "LinkedIn profile optimization",
  ];

  const handleSendMessage = async () => {
    if (!currentMessage.trim() && attachedFiles.length === 0) return;

    const userMessage: Message = {
      id: messages.length + 1,
      content: currentMessage,
      sender: "user",
      timestamp: new Date(),
      attachments: attachedFiles.map((file) => ({
        name: file.name,
        type: file.type,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      })),
    };

    setMessages((prev) => [...prev, userMessage]);
    setCurrentMessage("");
    setAttachedFiles([]);
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        content: generateAIResponse(currentMessage),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000);
  };

  const generateAIResponse = (userMessage: string): string => {
    const responses = {
      resume:
        "I'd be happy to help you with your resume! Please upload your current resume (PDF format preferred), and I'll provide detailed feedback on structure, content, keywords, and formatting. I'll also suggest improvements based on current industry standards.",
      interview:
        "Great! Let's practice some interview questions. I'll start with common ones and then we can focus on specific areas. Here are some fundamental questions:\n\n1. Tell me about yourself\n2. Why are you interested in this role?\n3. What are your strengths and weaknesses?\n\nWould you like to practice answering any of these, or shall we focus on a specific type of interview (technical, behavioral, etc.)?",
      career:
        "I can help you explore different career paths based on your interests, skills, and goals. To provide the best advice, could you tell me:\n\n• Your current field of study or work\n• Your interests and passions\n• Skills you'd like to develop\n• Preferred work environment\n• Long-term career goals\n\nThis will help me suggest suitable career paths and development strategies.",
      skills:
        "Skill development is crucial for career growth! I can help you create a personalized learning plan. Here's what I can assist with:\n\n✅ Identify in-demand skills for your field\n✅ Create a structured learning roadmap\n✅ Recommend resources and courses\n✅ Set realistic milestones\n✅ Track your progress\n\nWhat specific area would you like to focus on?",
      default:
        "I understand you're looking for career guidance. I'm here to help with various aspects of your professional development. Feel free to ask me about resume reviews, interview preparation, career planning, skill development, or any other career-related questions. You can also upload documents for me to analyze!",
    };

    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes("resume")) return responses.resume;
    if (lowerMessage.includes("interview")) return responses.interview;
    if (lowerMessage.includes("career")) return responses.career;
    if (lowerMessage.includes("skill")) return responses.skills;
    return responses.default;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachedFiles((prev) => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleQuickPrompt = (prompt: string) => {
    setCurrentMessage(prompt);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <ModernNavigation currentPage="ask-ai" />
      {/* <nav className="w-full px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Ask AI
              </span>
            </div>
          </div>
        </div>
      </nav> */}

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
          {/* Conversation History Sidebar */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Conversation History
                </CardTitle>
                <Button className="w-full gradient-primary text-white border-0 hover:opacity-90">
                  New Conversation
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100vh-350px)]">
                  <div className="space-y-2 p-4">
                    {conversations.map((conversation) => (
                      <div
                        key={conversation.id}
                        className="p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                      >
                        <h4 className="font-medium text-sm truncate mb-1">
                          {conversation.title}
                        </h4>
                        <p className="text-xs text-muted-foreground truncate mb-2">
                          {conversation.lastMessage}
                        </p>
                        <div className="text-xs text-muted-foreground">
                          {conversation.timestamp.toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">
                      AI Career Assistant
                    </CardTitle>
                    <CardDescription className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      Online and ready to help
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              {/* Messages Area */}
              <div className="flex-1 overflow-hidden">
                <ScrollArea className="h-full p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[80%] ${
                            message.sender === "user" ? "order-2" : "order-1"
                          }`}
                        >
                          <div
                            className={`rounded-2xl px-4 py-3 ${
                              message.sender === "user"
                                ? "gradient-primary text-white"
                                : "bg-muted text-foreground"
                            }`}
                          >
                            <p className="text-sm leading-relaxed whitespace-pre-line">
                              {message.content}
                            </p>

                            {/* Attachments */}
                            {message.attachments &&
                              message.attachments.length > 0 && (
                                <div className="mt-3 space-y-2">
                                  {message.attachments.map(
                                    (attachment, index) => (
                                      <div
                                        key={index}
                                        className="flex items-center space-x-2 p-2 bg-white/10 rounded-lg"
                                      >
                                        <FileText className="w-4 h-4" />
                                        <div className="flex-1">
                                          <p className="text-xs font-medium">
                                            {attachment.name}
                                          </p>
                                          <p className="text-xs opacity-70">
                                            {attachment.size}
                                          </p>
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                          </div>
                          <div
                            className={`mt-1 ${
                              message.sender === "user"
                                ? "text-right"
                                : "text-left"
                            }`}
                          >
                            <span className="text-xs text-muted-foreground">
                              {message.timestamp.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>

                        <Avatar
                          className={`w-8 h-8 ${
                            message.sender === "user"
                              ? "order-1 ml-3"
                              : "order-2 mr-3"
                          }`}
                        >
                          {message.sender === "user" ? (
                            <AvatarFallback>You</AvatarFallback>
                          ) : (
                            <div className="w-full h-full gradient-primary rounded-full flex items-center justify-center">
                              <Brain className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </Avatar>
                      </div>
                    ))}

                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-8 h-8">
                            <div className="w-full h-full gradient-primary rounded-full flex items-center justify-center">
                              <Brain className="w-4 h-4 text-white" />
                            </div>
                          </Avatar>
                          <div className="bg-muted rounded-2xl px-4 py-3">
                            <div className="flex space-x-2">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                              <div
                                className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                                style={{ animationDelay: "0.1s" }}
                              ></div>
                              <div
                                className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>

              {/* Quick Prompts */}
              {messages.length === 1 && (
                <div className="p-4 border-t bg-muted/50">
                  <h4 className="text-sm font-medium mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Quick Prompts
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {quickPrompts.map((prompt, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs h-8"
                        onClick={() => handleQuickPrompt(prompt)}
                      >
                        {prompt}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="border-t p-4 space-y-3">
                {/* Attached Files */}
                {attachedFiles.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {attachedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 bg-muted rounded-lg px-3 py-2"
                      >
                        <FileText className="w-4 h-4" />
                        <span className="text-sm truncate max-w-32">
                          {file.name}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-4 w-4 p-0"
                          onClick={() => removeFile(index)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex space-x-2">
                  <div className="flex-1 relative">
                    <Textarea
                      placeholder="Ask me anything about your career..."
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      className="resize-none min-h-[60px] pr-20"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <div className="absolute right-2 bottom-2 flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Paperclip className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Mic className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={
                      !currentMessage.trim() && attachedFiles.length === 0
                    }
                    className="gradient-primary text-white border-0 hover:opacity-90 px-6"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.mp3,.wav"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Supports PDF, DOC, PPT, images, and audio files</span>
                  <span>Press Shift+Enter for new line</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
