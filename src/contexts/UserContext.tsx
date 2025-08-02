"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  university?: string;
  major?: string;
  academicYear?: string;
  careerInterests: string[];
  skills: Skill[];
  projects: Project[];
  achievements: Achievement[];
  isOnboarded: boolean;
}

interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
  projectsUsed: number;
}

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: 'completed' | 'in-progress' | 'planned';
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  views: number;
  likes: number;
  createdAt: Date;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'project' | 'skill' | 'social' | 'milestone';
  earnedAt: Date;
  badge?: string;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (updates: Partial<User>) => void;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (userData: Partial<User>) => Promise<boolean>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const STORAGE_KEY = 'dreate_user';

// Mock user data
const mockUser: User = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@stanford.edu',
  avatar: '/avatar.jpg',
  bio: 'Passionate computer science student with experience in full-stack web development. I love building innovative solutions that make a difference.',
  location: 'San Francisco, CA',
  university: 'Stanford University',
  major: 'Computer Science',
  academicYear: 'junior',
  careerInterests: ['Software Engineering', 'Data Science', 'Product Management'],
  skills: [
    { id: '1', name: 'JavaScript', level: 85, category: 'Programming', projectsUsed: 12 },
    { id: '2', name: 'React', level: 80, category: 'Frontend', projectsUsed: 8 },
    { id: '3', name: 'Node.js', level: 70, category: 'Backend', projectsUsed: 6 },
    { id: '4', name: 'Python', level: 75, category: 'Programming', projectsUsed: 10 },
    { id: '5', name: 'SQL', level: 65, category: 'Database', projectsUsed: 5 },
    { id: '6', name: 'UI/UX Design', level: 60, category: 'Design', projectsUsed: 4 },
  ],
  projects: [
    {
      id: '1',
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce application with React, Node.js, and MongoDB',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      status: 'completed',
      githubUrl: 'https://github.com/johndoe/ecommerce',
      liveUrl: 'https://ecommerce-demo.com',
      featured: true,
      views: 1234,
      likes: 89,
      createdAt: new Date('2023-10-15')
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates',
      technologies: ['React', 'Firebase', 'Material-UI'],
      status: 'completed',
      githubUrl: 'https://github.com/johndoe/taskapp',
      liveUrl: 'https://taskapp-demo.com',
      featured: true,
      views: 876,
      likes: 67,
      createdAt: new Date('2023-09-20')
    },
    {
      id: '3',
      title: 'Weather Dashboard',
      description: 'Interactive weather dashboard with forecasts',
      technologies: ['JavaScript', 'Chart.js', 'OpenWeather API'],
      status: 'completed',
      githubUrl: 'https://github.com/johndoe/weather',
      liveUrl: 'https://weather-dashboard.com',
      featured: false,
      views: 543,
      likes: 34,
      createdAt: new Date('2023-08-10')
    }
  ],
  achievements: [
    {
      id: '1',
      title: 'Hackathon Winner',
      description: '1st place at Stanford CodeFest 2023',
      type: 'milestone',
      earnedAt: new Date('2023-11-15'),
      badge: 'trophy'
    },
    {
      id: '2',
      title: 'Quick Learner',
      description: 'Completed 5 courses in one month',
      type: 'course',
      earnedAt: new Date('2023-10-30'),
      badge: 'lightning'
    },
    {
      id: '3',
      title: 'Open Source Contributor',
      description: 'Made 10+ contributions to open source projects',
      type: 'project',
      earnedAt: new Date('2023-10-01'),
      badge: 'github'
    }
  ],
  isOnboarded: true
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load user from localStorage on mount
    try {
      const savedUser = localStorage.getItem(STORAGE_KEY);
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        // Convert date strings back to Date objects
        parsedUser.projects = parsedUser.projects?.map((project: any) => ({
          ...project,
          createdAt: new Date(project.createdAt)
        }));
        parsedUser.achievements = parsedUser.achievements?.map((achievement: any) => ({
          ...achievement,
          earnedAt: new Date(achievement.earnedAt)
        }));
        setUser(parsedUser);
      }
    } catch (err) {
      console.error('Failed to load user from storage:', err);
      setError('Failed to load user data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveUser = (userData: User | null) => {
    try {
      if (userData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (err) {
      console.error('Failed to save user to storage:', err);
    }
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    saveUser(updatedUser);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept any email/password combination
      if (email && password) {
        setUser(mockUser);
        saveUser(mockUser);
        return true;
      } else {
        setError('Invalid credentials');
        return false;
      }
    } catch (err) {
      setError('Login failed');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: Partial<User>): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        ...mockUser,
        ...userData,
        id: Math.random().toString(36).substr(2, 9),
        isOnboarded: false,
        skills: [],
        projects: [],
        achievements: [],
        careerInterests: []
      };
      
      setUser(newUser);
      saveUser(newUser);
      return true;
    } catch (err) {
      setError('Signup failed');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    saveUser(null);
    setError(null);
  };

  const value: UserContextType = {
    user,
    setUser,
    updateUser,
    isLoading,
    error,
    login,
    logout,
    signup
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}