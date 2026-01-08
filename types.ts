
export type UserTier = 'Free' | 'Gold' | 'Platinum';

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
}

export interface CareerPreferences {
  targetRoles: string[];
  minSalary: string;
  workModels: ('Remoto' | 'Híbrido' | 'Presencial')[];
  contractTypes: ('CLT' | 'PJ' | 'Freelance')[];
  industries: string[];
}

export interface User {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  bio: string;
  skills: string[];
  connectionsCount: number;
  level: number;
  xp: number;
  verifiedSkills: { skill: string; score: number; date: string }[];
  influenceScore: number;
  experiences: Experience[];
  education: Education[];
  preferences: CareerPreferences;
  completeness: number; // 0-100
  tier: UserTier;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'CLT / Integral' | 'Meio Período' | 'Remoto' | 'PJ / Contrato';
  description: string;
  postedAt: string;
  skills: string[];
  logo: string;
  coordinates?: { lat: number; lng: number; };
  matchScore?: number;
  matchReason?: string;
  viewsCount?: number;
  applicantsCount?: number;
  isHot?: boolean;
  isSponsored?: boolean;
}

export interface UserStats {
  profileScore: number;
  applicationsCount: number;
  interviewsCount: number;
  level: number;
  xp: number;
  tier: UserTier;
  aiTokens: number;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
}

export interface SavedFilter {
  id: string;
  name: string;
  active: boolean;
  searchTerm?: string;
  typeFilter?: string;
}

export interface Notification {
  id: string;
  type: 'match' | 'ai';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  jobId?: string;
}
