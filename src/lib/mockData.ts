// Mock data for the DREATE platform

export interface FeedPost {
  id: number;
  author: {
    name: string;
    avatar: string;
    title: string;
    verified: boolean;
  };
  timestamp: string;
  content: string;
  type: "hackathons" | "industry" | "success" | "learning" | "networking";
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  tags: string[];
}

export interface CareerPath {
  id: number;
  title: string;
  company: string;
  industry: string;
  experience: string;
  location: string;
  salaryMin: number;
  salaryMax: number;
  match: number;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  growth: string;
  demand: string;
  remote: boolean;
  benefits: string[];
  rating: number;
}

export interface Course {
  id: number;
  title: string;
  provider: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  students: number;
  price: number;
  skills: string[];
  topics: string[];
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

// Feed Posts
export const mockFeedPosts: FeedPost[] = [
  {
    id: 1,
    author: {
      name: "Sarah Chen",
      avatar: "/avatar1.jpg",
      title: "Software Engineer at Google",
      verified: true
    },
    timestamp: "2 hours ago",
    content: "Just wrapped up an amazing hackathon at Stanford! Our team built an AI-powered study buddy that helps students create personalized learning plans. The experience reminded me why I love coding - it's all about solving real problems. 🚀\n\nSpecial thanks to my teammates: Alex, Maria, and David. We couldn't have done it without our diverse skill sets coming together!",
    type: "hackathons",
    image: "/hackathon-image.jpg",
    likes: 127,
    comments: 23,
    shares: 8,
    tags: ["#hackathon", "#AI", "#education", "#teamwork"]
  },
  {
    id: 2,
    author: {
      name: "Tech Career Hub",
      avatar: "/company-logo.jpg",
      title: "Career Development Platform",
      verified: true
    },
    timestamp: "4 hours ago",
    content: "🔥 INDUSTRY UPDATE: The demand for full-stack developers has increased by 35% this quarter!\n\nTop skills in demand:\n• React/Next.js\n• Node.js\n• TypeScript\n• Cloud platforms (AWS, Azure)\n• Docker & Kubernetes\n\nAre you ready to level up your skills? Comment below with your current tech stack! 👇",
    type: "industry",
    likes: 342,
    comments: 87,
    shares: 156,
    tags: ["#techtrends", "#fullstack", "#careers"]
  },
  {
    id: 3,
    author: {
      name: "Marcus Johnson",
      avatar: "/avatar2.jpg",
      title: "CS Student at MIT",
      verified: false
    },
    timestamp: "6 hours ago",
    content: "FROM ZERO TO HERO: My coding journey update! 📈\n\n6 months ago, I barely knew HTML. Today, I just got my first internship offer at a fintech startup! Here's what helped me:\n\n✅ Consistent daily practice (1-2 hours)\n✅ Building real projects (not just tutorials)\n✅ Contributing to open source\n✅ Networking with other developers\n✅ Never giving up when things got tough\n\nTo everyone just starting out - you've got this! The journey isn't easy, but it's so worth it. 💪",
    type: "success",
    likes: 892,
    comments: 156,
    shares: 234,
    tags: ["#codingjourney", "#internship", "#motivation"]
  },
  {
    id: 4,
    author: {
      name: "AI Learning Lab",
      avatar: "/ai-lab-logo.jpg",
      title: "Educational Platform",
      verified: true
    },
    timestamp: "8 hours ago",
    content: "📚 FREE COURSE ALERT: Introduction to Machine Learning\n\nWe're launching a comprehensive ML course designed specifically for students! Here's what you'll learn:\n\n🎯 Week 1: Python basics & data manipulation\n🎯 Week 2: Statistics & probability fundamentals\n🎯 Week 3: Supervised learning algorithms\n🎯 Week 4: Deep learning with neural networks\n🎯 Week 5: Real-world project implementation\n\nEnrollment opens Monday. Who's ready to dive into AI? 🧠🤖",
    type: "learning",
    likes: 445,
    comments: 92,
    shares: 178,
    tags: ["#machinelearning", "#freecourse", "#AI", "#education"]
  },
  {
    id: 5,
    author: {
      name: "Jessica Lee",
      avatar: "/avatar3.jpg",
      title: "UX Designer at Figma",
      verified: true
    },
    timestamp: "12 hours ago",
    content: "Design tip for developers: Your code might be perfect, but if users can't figure out how to use your app, it's not going to succeed.\n\nHere are 5 quick UX improvements you can make today:\n1. Add loading states\n2. Improve error messages\n3. Make buttons look clickable\n4. Add hover effects\n5. Use consistent spacing\n\nSmall changes, big impact! What's your biggest UX challenge?",
    type: "learning",
    likes: 203,
    comments: 45,
    shares: 67,
    tags: ["#UX", "#design", "#development", "#tips"]
  }
];

// Career Paths
export const mockCareerPaths: CareerPath[] = [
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
    description: "Build scalable web applications and work on cutting-edge technologies that impact billions of users worldwide.",
    requiredSkills: ["JavaScript", "React", "Node.js", "SQL", "Git"],
    preferredSkills: ["TypeScript", "AWS", "Docker"],
    growth: "High",
    demand: "Very High",
    remote: false,
    benefits: ["Health Insurance", "401k", "Stock Options", "Free Meals"],
    rating: 4.8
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
    description: "Analyze user behavior data to improve recommendation algorithms and drive business insights.",
    requiredSkills: ["Python", "Machine Learning", "SQL", "Data Analysis"],
    preferredSkills: ["TensorFlow", "AWS", "R", "Statistics"],
    growth: "Very High",
    demand: "High",
    remote: true,
    benefits: ["Unlimited PTO", "Health Insurance", "Learning Budget"],
    rating: 4.6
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
    description: "Lead product strategy and work cross-functionally to build financial infrastructure for the internet.",
    requiredSkills: ["Product Management", "Agile", "Data Analysis"],
    preferredSkills: ["SQL", "UI/UX Design", "Market Research"],
    growth: "High",
    demand: "High",
    remote: false,
    benefits: ["Equity", "Health Insurance", "Professional Development"],
    rating: 4.7
  }
];

// Courses
export const mockCourses: Course[] = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    provider: "Udemy",
    description: "Learn HTML, CSS, JavaScript, Node.js, React, MongoDB and more!",
    duration: "65 hours",
    difficulty: "Beginner",
    rating: 4.7,
    students: 123456,
    price: 89.99,
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    topics: ["Frontend Development", "Backend Development", "Full Stack"]
  },
  {
    id: 2,
    title: "Machine Learning A-Z",
    provider: "Coursera",
    description: "Hands-on Python & R in data science. Complete ML course with Python & R.",
    duration: "44 hours",
    difficulty: "Intermediate",
    rating: 4.5,
    students: 89432,
    price: 49.99,
    skills: ["Python", "R", "Machine Learning", "Data Science"],
    topics: ["Artificial Intelligence", "Data Analysis", "Statistics"]
  },
  {
    id: 3,
    title: "UI/UX Design Specialization",
    provider: "Coursera",
    description: "Learn to design and prototype effective, delightful user experiences.",
    duration: "32 hours",
    difficulty: "Beginner",
    rating: 4.6,
    students: 67890,
    price: 39.99,
    skills: ["UI Design", "UX Design", "Prototyping", "User Research"],
    topics: ["Design", "User Experience", "Interface Design"]
  }
];

// Notifications
export const mockNotifications: Notification[] = [
  {
    id: 1,
    title: "New Course Recommendation",
    message: "Based on your interests, we recommend 'Advanced React Patterns'",
    type: "info",
    timestamp: new Date(Date.now() - 30 * 60000),
    read: false,
    actionUrl: "/courses/advanced-react"
  },
  {
    id: 2,
    title: "Achievement Unlocked!",
    message: "Congratulations! You've earned the 'Quick Learner' badge",
    type: "success",
    timestamp: new Date(Date.now() - 2 * 60 * 60000),
    read: false
  },
  {
    id: 3,
    title: "Upcoming Event",
    message: "Tech Career Fair starts in 2 hours. Don't forget to join!",
    type: "warning",
    timestamp: new Date(Date.now() - 3 * 60 * 60000),
    read: true,
    actionUrl: "/events/tech-career-fair"
  },
  {
    id: 4,
    title: "Profile Update",
    message: "Your profile has been successfully updated",
    type: "success",
    timestamp: new Date(Date.now() - 24 * 60 * 60000),
    read: true
  }
];

// Trending Topics
export const mockTrendingTopics = [
  "#ReactJS", "#DataScience", "#MachineLearning", "#WebDevelopment", 
  "#UXDesign", "#Startup", "#TechCareers", "#Internship", "#AI", "#CloudComputing"
];

// Suggested Connections
export const mockSuggestedConnections = [
  { name: "Emma Watson", title: "UX Designer", mutualConnections: 12, avatar: "/avatar4.jpg" },
  { name: "David Kim", title: "Data Scientist", mutualConnections: 8, avatar: "/avatar5.jpg" },
  { name: "Lisa Zhang", title: "Product Manager", mutualConnections: 15, avatar: "/avatar6.jpg" },
  { name: "Michael Chen", title: "Software Engineer", mutualConnections: 6, avatar: "/avatar7.jpg" },
  { name: "Sophie Turner", title: "Marketing Manager", mutualConnections: 9, avatar: "/avatar8.jpg" }
];

// Upcoming Events
export const mockUpcomingEvents = [
  {
    id: 1,
    title: "Tech Meetup",
    date: "Tomorrow, 7:00 PM",
    type: "Virtual",
    description: "Join us for an evening of networking and tech talks"
  },
  {
    id: 2,
    title: "Career Fair",
    date: "Friday, 10:00 AM",
    type: "In-person",
    description: "Meet recruiters from top tech companies"
  },
  {
    id: 3,
    title: "Hackathon 2024",
    date: "Next Weekend",
    type: "Hybrid",
    description: "48-hour coding challenge with amazing prizes"
  }
];

// Learning Statistics
export const mockLearningStats = {
  totalHoursThisWeek: 12,
  completedLessons: 5,
  currentStreak: 7,
  totalCourses: 15,
  averageProgress: 68,
  skillsLearned: 8,
  projectsCompleted: 3,
  achievementsEarned: 12
};

// Progress Data for Charts
export const mockProgressData = [
  { name: 'Jan', progress: 20 },
  { name: 'Feb', progress: 35 },
  { name: 'Mar', progress: 45 },
  { name: 'Apr', progress: 52 },
  { name: 'May', progress: 61 },
  { name: 'Jun', progress: 68 }
];

// Skill Distribution
export const mockSkillDistribution = [
  { name: 'Programming', value: 40, color: '#667eea' },
  { name: 'Frontend', value: 25, color: '#4facfe' },
  { name: 'Backend', value: 20, color: '#f093fb' },
  { name: 'Design', value: 10, color: '#43e97b' },
  { name: 'Other', value: 5, color: '#ffa726' }
];

// Companies
export const mockCompanies = [
  { name: "Google", logo: "/google-logo.png", openPositions: 245 },
  { name: "Microsoft", logo: "/microsoft-logo.png", openPositions: 189 },
  { name: "Apple", logo: "/apple-logo.png", openPositions: 156 },
  { name: "Amazon", logo: "/amazon-logo.png", openPositions: 298 },
  { name: "Meta", logo: "/meta-logo.png", openPositions: 134 },
  { name: "Netflix", logo: "/netflix-logo.png", openPositions: 67 },
  { name: "Spotify", logo: "/spotify-logo.png", openPositions: 89 },
  { name: "Stripe", logo: "/stripe-logo.png", openPositions: 123 }
];

// Chat Messages for AI Assistant
export const mockChatHistory = [
  {
    id: 1,
    title: "Resume Review Session",
    lastMessage: "Your resume looks great! Here are some suggestions...",
    timestamp: new Date(Date.now() - 24 * 60 * 60000)
  },
  {
    id: 2,
    title: "Interview Preparation",
    lastMessage: "Let's practice some behavioral questions...",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60000)
  },
  {
    id: 3,
    title: "Career Path Discussion",
    lastMessage: "Based on your interests, I'd recommend...",
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60000)
  }
];

// Export utility functions
export const getRandomElement = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const getRandomElements = <T>(array: T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const filterByType = <T extends { type: string }>(
  items: T[], 
  type: string
): T[] => {
  return items.filter(item => item.type === type);
};

export const sortByDate = <T extends { timestamp: Date | string }>(
  items: T[], 
  ascending = false
): T[] => {
  return [...items].sort((a, b) => {
    const dateA = new Date(a.timestamp);
    const dateB = new Date(b.timestamp);
    return ascending ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
  });
};