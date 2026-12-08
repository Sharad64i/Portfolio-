export type Theme = 'dark' | 'light';

export interface Profile {
  name: string;
  role: string;
  intro: string;
  image: string;
  imageAlt: string;
  resume: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  page: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
  impact?: string;
  image?: string;
  imageAlt?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  summary?: string;
  description: string;
  status?: string;
  image?: string;
  imageAlt?: string;
  previewImage?: string;
  previewAlt?: string;
  focus?: string[];
  tech?: string[];
  features?: ProjectFeature[];
  goal?: string;
  links: ProjectLink[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
}

export interface EducationEntry {
  school: string;
  detail: string;
  period: string;
}

export interface Certification {
  name: string;
  date: string;
}
