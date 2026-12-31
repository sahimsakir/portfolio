export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'email' | 'phone' | 'location';
}

export interface SkillItem {
  name: string;
  percentage: number; // 0-100
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  logo: string;
  position: string;
  duration: string;
  location: string;
  summary: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  screenshot: string;
  technologies: string[];
  github: string | null;
  demo: string | null;
  challenges: string;
  solution: string;
  architecture: string;
  features: string[];
  featured: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  result?: string;
}

export interface VolunteerItem {
  id: string;
  role: string;
  organisation: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  location?: string;
}

export interface AchievementStat {
  label: string;
  value: number;
  suffix?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  references?: { title: string; url: string }[];
  content: string[]; // one block per entry; see utils/articleBlocks.ts for the supported forms
  coverImage: string;
  coverAlt: string;
  date: string;
  readTime: string;
  tags: string[];
}
