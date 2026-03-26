import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

export const MotionTags = {
  article: motion.article,
  aside: motion.aside,
  div: motion.div,
  header: motion.header,
  li: motion.li,
  main: motion.main,
  section: motion.section,
  ul: motion.ul,
};

export const viewport = {
  once: true,
  amount: 0.18,
};

export const pageTransition = {
  initial: {
    opacity: 0,
    y: 24,
    filter: "blur(10px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.78,
      ease,
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    filter: "blur(8px)",
    transition: {
      duration: 0.45,
      ease,
    },
  },
};

export const fadeUp = (delay = 0, y = 36, duration = 0.8) => ({
  hidden: {
    opacity: 0,
    y,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay,
      duration,
      ease,
    },
  },
});

export const fadeIn = (delay = 0, duration = 0.7) => ({
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      delay,
      duration,
      ease,
    },
  },
});

export const scaleIn = (delay = 0, duration = 0.72) => ({
  hidden: {
    opacity: 0,
    scale: 0.95,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      delay,
      duration,
      ease,
    },
  },
});

export const staggerContainer = (stagger = 0.12, delayChildren = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export { motion, useReducedMotion };
