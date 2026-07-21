import type { Transition, Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// Used instead of `fadeUp` when the visitor prefers reduced motion —
// keeps the same reveal-on-scroll behavior but drops the distance/duration
// to near-zero rather than skipping the transition class entirely.
export const fadeUpReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

export const staggerContainer = (stagger = 0.08): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger },
  },
});

export const staggerContainerReduced: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0 } },
};

export const springHover: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 20,
};
