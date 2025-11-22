import { IconType } from 'react-icons';

// Personal Information
export interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  resumePath: string;
  avatar?: string;
}

// Hero Section
export interface HeroContent {
  greeting: string;
  subtitle: string;
  description: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA: {
    text: string;
    href: string;
  };
}

// Profile/About Section
export interface ProfileContent {
  summary: string;
  highlights?: string[];
}

// Statistics
export interface Statistic {
  label: string;
  value: string;
  icon: string;
  description?: string;
}

// Skills
export interface Skill {
  name: string;
  icon: IconType;
  color: string;
  level?: number; // 0-100 for progress bar if needed
}

export interface SkillCategory {
  title: string;
  gradient: string;
  skills: Skill[];
}

// Experience
export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
  achievements: string[];
  technologies: string[];
  companyUrl?: string;
  location?: string;
}

// Case Study for Projects
export interface CaseStudy {
  problem: string;
  solution: string;
  challenges: string[];
  impact: string[];
  screenshots?: string[];
}

// Projects
export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  type: string;
  technologies: string[];
  features: string[];
  gradient: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  npmUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
}

// Education
export interface Education {
  degree: string;
  institution: string;
  cgpa?: string;
  year: string;
  location?: string;
  achievements?: string[];
}

// Achievements/Highlights
export interface Achievement {
  title: string;
  description: string;
  icon: string;
  color: string;
}

// Social Links
export interface SocialLink {
  name: string;
  icon: IconType;
  url: string;
  color: string;
}

// Navigation
export interface NavLink {
  name: string;
  href: string;
}

// Contact Info
export interface ContactInfo {
  icon: IconType;
  label: string;
  value: string;
  href?: string;
  color: string;
}

// SEO/Meta
export interface SiteConfig {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  siteUrl?: string;
  ogImage?: string;
}

// Additional Skills (text only)
export type AdditionalSkill = string;

// Testimonials
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar?: string;
  content: string;
  rating: number;
  date?: string;
}

// Blog/Articles
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  tags: string[];
  url?: string;
  featured?: boolean;
}
