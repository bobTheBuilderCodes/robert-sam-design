export type Category =
  | "Mobile Apps"
  | "Dashboards"
  | "Fintech"
  | "Real Estate"
  | "SaaS"
  | "Branding";

export interface SeoMeta {
  title: string;
  description: string;
  keywords: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  company: string;
  summary: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: Category;
  summary: string;
  description: string;
  featured: boolean;
  published: boolean;
  coverImage: string;
  gallery: string[];
  tags: string[];
  year: string;
  metrics: string[];
  tools: string[];
  heroLabel: string;
  seo: SeoMeta;
  problem: string;
  research: string[];
  personas: string[];
  wireframes: string[];
  results: string[];
  sortOrder: number;
}

export interface SiteContent {
  hero: {
    name: string;
    title: string;
    intro: string;
    availability: string;
  };
  brands: string[];
  testimonials: Testimonial[];
  timeline: TimelineItem[];
  skills: SkillGroup[];
  philosophy: string[];
  funFacts: string[];
  certifications: string[];
  seo?: SeoMeta;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
