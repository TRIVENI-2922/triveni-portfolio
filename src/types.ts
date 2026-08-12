export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  shortBio: string;
  fullAbout: string;
  aboutBio?: string;
  university: string;
  degree: string;
  graduationYear: string;
  cgpa: string;
  currentFocus: string;
  github: string;
  portfolio: string;
  portfolioUrl?: string;
  linkedin: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  profilePhoto?: string;
}

export interface InterestArea {
  id: string;
  title: string;
  description?: string;
  iconName?: string;
  tags?: string[];
}

export interface SkillCategory {
  id?: string;
  title: string;
  skills: { name: string; iconName?: string; highlight?: boolean; level?: number }[];
}

export interface Project {
  id: string;
  name?: string;
  title?: string;
  description: string;
  technologies?: string[];
  features?: string[];
  highlights?: string[];
  tags?: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  liveUrl?: string;
  category: string;
  image?: string;
  featured?: boolean;
}

export interface Certification {
  id: string;
  name?: string;
  title?: string;
  issuer?: string;
  organization?: string;
  issuingOrganization?: string;
  date: string;
  description?: string;
  certificateLink?: string;
  certificateUrl?: string;
  credentialUrl?: string;
  image?: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  cgpa: string;
  location?: string;
  relevantCourses?: string[];
  highlights?: string[];
  careerFocus?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration?: string;
  period?: string;
  description: string;
  certificateUrl?: string;
  highlights?: string[];
  isPlaceholder?: boolean;
}
