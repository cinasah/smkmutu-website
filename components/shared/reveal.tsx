"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealVariant = "up" | "down" | "left" | "right" | "zoom" | "blur";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  /** Trigger once (default) or every time it enters the viewport. */
  once?: boolean;
}

/* Redesign sprint: offsets 36px→16px and duration 0.7s→0.42s
   (docs/MOTION_SYSTEM.md §4 — "slow" entrance token). Large offsets and long
   durations draw attention to the animation instead of the content; at 16px
   the motion reads as a settle, not a slide. */
const offsets: Record<RevealVariant, { x?: number; y?: number; scale?: number; filter?: string }> = {
  up: { y: 16 },
  down: { y: -16 },
  left: { x: 16 },
  right: { x: -16 },
  zoom: { scale: 0.96 },
  blur: { filter: "blur(8px)" },
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Scroll-triggered entrance animation wrapper (fade + slide/zoom/blur). */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 0.42,
  className,
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const from = offsets[variant];
  const variants: Variants = {
    hidden: { opacity: 0, ...from },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration, delay, ease: EASE_OUT },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

/** Staggered container: children wrapped in <StaggerItem> animate in sequence. */
export function Stagger({
  children,
  className,
  gap = 0.08,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: gap } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
