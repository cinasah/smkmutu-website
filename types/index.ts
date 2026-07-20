import type { IconName } from "@/lib/icon-map";

/** Detailed spec for a placeholder image, ready for AI image generation. */
export interface ImageSpec {
  /** Accessible alt text (short, factual). */
  alt: string;
  /** Detailed generation prompt for AI image tools. */
  prompt: string;
  /** Visual tone of the rendered placeholder. */
  tone: "blue" | "gold" | "sky" | "sand" | "night";
  /** Decorative icon shown on the placeholder. */
  icon?: IconName;
  /** Short visible label on the placeholder. */
  label?: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: IconName;
}

export interface NavItem {
  label: string;
  href?: string;
  columns?: {
    title: string;
    links: NavLink[];
  }[];
  featured?: {
    title: string;
    description: string;
    href: string;
    cta: string;
  };
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: IconName;
}

export interface Pillar {
  title: string;
  description: string;
  icon: IconName;
}

export interface LevelInfo {
  slug: "pem" | "smp" | "smk";
  short: string;
  name: string;
  ages: string;
  tagline: string;
  description: string;
  highlights: { title: string; description: string; icon: IconName }[];
  curriculum: string[];
  image: ImageSpec;
}

export interface Program {
  title: string;
  description: string;
  icon: IconName;
  points: string[];
  image: ImageSpec;
}

export interface Facility {
  title: string;
  description: string;
  icon: IconName;
  image: ImageSpec;
}

export interface Teacher {
  name: string;
  role: string;
  credential: string;
  quote: string;
  image: ImageSpec;
}

export interface Leader {
  name: string;
  role: string;
  bio: string;
  image: ImageSpec;
}

export interface Testimonial {
  name: string;
  relation: string;
  quote: string;
  image: ImageSpec;
}

export interface NewsPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  body: string[];
  image: ImageSpec;
}

export interface EventItem {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "Umum" | "Pendaftaran" | "Asrama" | "Biaya";
}

export interface Achievement {
  title: string;
  student: string;
  level: string;
  year: string;
  scope: "Internasional" | "Nasional" | "Provinsi";
  icon: IconName;
}

export interface GalleryItem {
  title: string;
  category: string;
  image: ImageSpec;
  wide?: boolean;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface ScheduleItem {
  time: string;
  activity: string;
  icon: IconName;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
  icon: IconName;
}

export interface Scholarship {
  title: string;
  coverage: string;
  description: string;
  criteria: string[];
  icon: IconName;
}
