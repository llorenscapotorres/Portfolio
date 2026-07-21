"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { springHover } from "@/components/motion/variants";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={springHover}
      className={`rounded-xl border border-border border-l-[3px] border-l-accent bg-bg-elevated p-7 shadow-card transition-shadow duration-200 hover:shadow-card-hover ${className}`}
    >
      {children}
    </motion.div>
  );
}
