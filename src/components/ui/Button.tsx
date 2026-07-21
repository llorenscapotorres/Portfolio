"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { springHover } from "@/components/motion/variants";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  target?: string;
  rel?: string;
  onClick?: () => void;
};

const variantClasses = {
  primary: "bg-accent text-white border-accent hover:bg-accent-hover hover:border-accent-hover",
  secondary:
    "bg-bg-elevated text-text border-border hover:text-accent hover:border-accent",
};

export function Button({
  href,
  children,
  variant = "secondary",
  target,
  rel,
  onClick,
}: ButtonProps) {
  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={springHover}
      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-display text-[0.95rem] font-semibold ${variantClasses[variant]}`}
    >
      {children}
    </motion.a>
  );
}
