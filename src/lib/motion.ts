import type { Transition, Variants } from "framer-motion";

/**
 * Centralized motion tokens for Threelogy Coffee - Mojopahit.
 * Restrained, editorial decelerating curves tuned for GPU-only transforms and opacity.
 */

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  micro: 0.2,
  modal: 0.25,
  reveal: 0.5,
  image: 0.75,
  heroImage: 1.1,
} as const;

export const SPRING_PILL: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: "some" as const,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.reveal,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: MOTION_DURATION.reveal,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const imageRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION_DURATION.image,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (stagger = 0.06) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};
