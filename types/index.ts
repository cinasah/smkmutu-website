import type { IconName } from "@/lib/icon-map";
import type { Photo } from "@/lib/media";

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
    /** Short category tag shown above the title on the mega-menu promo card. */
    kicker: string;
    title: string;
    description: string;
    href: string;
    cta: string;
    /** Real campus/practice photo — see lib/media.ts. No fabricated stock photos. */
    image?: Photo;
  };
}

export interface LevelInfo {
  slug: "boarding" | "reguler";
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

/**
 * Verification status for a piece of content, per docs/CONTENT_STRATEGY.md §2.
 * `pending` content must render an honest fallback, never the claim itself.
 */
export type Verification =
  | { status: "verified"; source: string; checkedAt: string }
  | { status: "pending"; owner: string; note: string };

export interface Sourced<T> {
  value: T;
  verification: Verification;
}

export interface MajorDetail {
  summary: string;
  competencies: string[];
  tools: string[];
  certifications: string[];
  careerPaths: string[];
  industryPartners: string[];
}

/** Kompetensi keahlian (jurusan). Name + code list source: docs/IA_FINAL.md §1.3. */
export interface Major {
  slug: string;
  /** Short code the school uses on class labels, e.g. "TKR", "MKT". */
  code: string;
  name: string;
  icon: IconName;
  detail: Sourced<MajorDetail>;
}

export interface Scholarship {
  title: string;
  coverage: string;
  description: string;
  criteria: string[];
  icon: IconName;
}
