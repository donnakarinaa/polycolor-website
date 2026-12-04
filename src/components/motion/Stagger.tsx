"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { MOTION_DURATION, MOTION_EASE, MOTION_OFFSET_Y, MOTION_STAGGER } from "@/lib/motion";

/** Plays its children's fade-up in sequence as soon as the page loads. */
export function StaggerOnLoad({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: {},
    show: { transition: reduce ? {} : { staggerChildren: MOTION_STAGGER, delayChildren: 0.15 } },
  };

  return (
    <motion.div className={className} variants={variants} initial="hidden" animate="show">
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: 0, y: MOTION_OFFSET_Y },
    show: {
      opacity: 1,
      y: 0,
      transition: reduce ? { duration: 0 } : { duration: MOTION_DURATION, ease: MOTION_EASE },
    },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
