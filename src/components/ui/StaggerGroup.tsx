"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  fadeUp,
  fadeUpReduced,
  staggerContainer,
  staggerContainerReduced,
} from "@/components/motion/variants";

export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={shouldReduceMotion ? staggerContainerReduced : staggerContainer(stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

// Child of `StaggerGroup` — inherits "hidden"/"visible" from the parent's
// variant context, so it must NOT set its own `initial`/`whileInView`.
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div className={className} variants={shouldReduceMotion ? fadeUpReduced : fadeUp}>
      {children}
    </motion.div>
  );
}
