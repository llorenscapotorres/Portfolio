"use client";

import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/content/hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { withBasePath } from "@/lib/withBasePath";
import {
  fadeUp,
  fadeUpReduced,
  staggerContainer,
  staggerContainerReduced,
} from "@/components/motion/variants";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const item = shouldReduceMotion ? fadeUpReduced : fadeUp;

  return (
    <section id="hero" className="relative scroll-mt-24 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -top-16 left-[15%] h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, 40, -20, 0], y: [0, 30, -30, 0] }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-4 right-[15%] h-80 w-80 rounded-full bg-accent-blue/20 blur-[120px]"
          animate={
            shouldReduceMotion
              ? undefined
              : { x: [0, -30, 20, 0], y: [0, -20, 20, 0] }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      </div>

      <Container className="py-24 text-center md:py-32">
        <motion.div
          variants={shouldReduceMotion ? staggerContainerReduced : staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={item}
            className="mb-2 font-display text-4xl tracking-tight text-text md:text-5xl lg:text-6xl"
          >
            {hero.name}
          </motion.h1>
          <motion.p
            variants={item}
            className="mb-7 font-mono text-[0.95rem] font-medium text-accent"
          >
            {hero.tagline}
          </motion.p>
          <motion.p
            variants={item}
            className="mx-auto mb-8 max-w-[720px] text-[1.05rem] text-text-muted"
          >
            {hero.lead}
          </motion.p>
          <motion.div
            variants={item}
            className="mb-12 flex flex-wrap justify-center gap-3.5"
          >
            <Button href="#experience">View Experience</Button>
            <Button href="#projects">View Projects</Button>
            <Button href="#contact">Contact Me</Button>
            <Button
              href={withBasePath("/CV_Llorens_Capo.pdf")}
              target="_blank"
              rel="noopener"
            >
              Download CV (PDF)
            </Button>
          </motion.div>
          <motion.div variants={item} className="flex flex-wrap justify-center gap-3">
            {hero.highlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full border border-border bg-bg-elevated px-4 py-2 font-mono text-[0.8rem] text-text-muted"
              >
                {highlight}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
