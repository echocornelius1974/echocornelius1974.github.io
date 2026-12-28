export type ProjectFilter = 'All' | 'Built' | 'In Progress';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: Exclude<ProjectFilter, 'All'>;
  year: string;
  role: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  tools: string[];
  image: string;
  imageAlt: string;
  repoUrl?: string;
  repoLabel?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface AboutPillar {
  label: string;
  title: string;
  detail: string;
}

export interface AboutContent {
  indexLabel: string;
  heading: string;
  subheading: string;
  leadStatement: string;
  paragraphs: string[];
  seekingNote: string;
  pillars: AboutPillar[];
}

export interface CredentialItem {
  id: string;
  type: 'Certification' | 'Achievement' | 'Competition';
  title: string;
  issuer: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  shortName: string;
  level: string;
  expectedGraduation: string;
  focusAreas: string[];
}

export interface WritingNote {
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface PortfolioProfile {
  alias: string;
  fullName: string;
  roleLine: string;
  headline: string;
  intro: string;
  seekingLine: string;
  email: string;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  socials: SocialLink[];
  marqueeItems: string[];
}

export interface ContactFormValues {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface SavedInquiry extends ContactFormValues {
  submittedAt: string;
}
