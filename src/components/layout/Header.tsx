"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Nav } from "@/components/layout/Nav";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";

export function Header() {
  const { scrollY } = useScroll();
  const paddingBlock = useTransform(scrollY, [0, 100], [20, 10]);

  return (
    <motion.header
      style={{ paddingTop: paddingBlock, paddingBottom: paddingBlock }}
      className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md"
    >
      <Nav />
      <ScrollProgressBar />
    </motion.header>
  );
}
