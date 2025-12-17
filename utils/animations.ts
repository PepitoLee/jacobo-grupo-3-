import { Variants } from 'framer-motion';

// Easing: Custom Bezier for "Heavy & Inertial" feel
const TRANSITION_EASE = [0.76, 0, 0.24, 1]; // "Power4.inOut" equivalent

export const pageVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: TRANSITION_EASE,
      when: "beforeChildren",
      staggerChildren: 0.1
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: TRANSITION_EASE,
    },
  },
};

export const splitTextContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
    },
  },
};

export const splitTextChild: Variants = {
  hidden: { y: "100%", rotate: 5 },
  visible: {
    y: 0,
    rotate: 0,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1], // The "Leap" ease
    },
  },
};

export const curtainReveal: Variants = {
  hidden: { scaleY: 0, originY: 1 },
  visible: { 
    scaleY: 1, 
    originY: 1,
    transition: { duration: 1, ease: TRANSITION_EASE }
  },
  exit: {
    scaleY: 0,
    originY: 0,
    transition: { duration: 0.8, ease: TRANSITION_EASE }
  }
};