import type { Leader, Teacher, Testimonial } from "@/types";

/**
 * NOTE (P0A, 26 Jul 2026): This file previously contained six fabricated
 * teachers, six fabricated school leaders, and five fabricated testimonials —
 * invented names, degrees, and quotes attached to a real school. All were
 * removed. Arrays stay empty until the school supplies verified names, roles,
 * photo consent, and real quotes. See docs/CONTENT_STRATEGY.md §4 and §5.
 *
 * Consuming components (TeachersSection, TestimonialsSection,
 * LeadershipPage) render an honest empty-state instead of a broken carousel
 * when these arrays are empty — do not re-populate with placeholder people.
 */

export const teachers: Teacher[] = [];

export const leaders: Leader[] = [];

export const testimonials: Testimonial[] = [];
