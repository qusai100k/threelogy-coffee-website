"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE, MOTION_DURATION } from "@/lib/motion";

type ScrollRevealVariant = "fade-up" | "fade" | "image";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Accessible viewport-triggered reveal wrapper.
 * - Uses GPU-composited opacity and transform only.
 * - Keeps a consistent <motion.div> tree between SSR and hydration so
 *   server-rendered inline styles are always overwritten cleanly.
 * - Combined with `.scroll-reveal-item` in globals.css, content is immediately
 *   visible from first SSR paint when prefers-reduced-motion is enabled.
 */
export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration,
  yOffset = 16,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const framerReduced = useReducedMotion();
  const [prefersReduced, setPrefersReduced] = useState(false);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [hasShown, setHasShown] = useState(false);
  const [observerSupported, setObserverSupported] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") {
      setObserverSupported(false);
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isReduced = prefersReduced || Boolean(framerReduced) || !observerSupported;

  useEffect(() => {
    if (isReduced || inView) {
      setHasShown(true);
      return;
    }

    const checkRect = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.top < window.innerHeight &&
        rect.bottom > 0 &&
        rect.left < window.innerWidth &&
        rect.right > 0
      ) {
        setHasShown(true);
      }
    };

    checkRect();
    const timer = window.setTimeout(checkRect, 350);
    const panel = ref.current?.closest("[data-deck-panel]");
    const deck = ref.current?.closest("main");
    panel?.addEventListener("scroll", checkRect, { passive: true });
    deck?.addEventListener("scroll", checkRect, { passive: true });
    window.addEventListener("resize", checkRect, { passive: true });

    return () => {
      window.clearTimeout(timer);
      panel?.removeEventListener("scroll", checkRect);
      deck?.removeEventListener("scroll", checkRect);
      window.removeEventListener("resize", checkRect);
    };
  }, [inView, isReduced]);

  const resolvedDuration =
    duration ?? (variant === "image" ? MOTION_DURATION.image : MOTION_DURATION.reveal);

  const hiddenState =
    variant === "image"
      ? { opacity: 0, scale: 1.04 }
      : variant === "fade"
      ? { opacity: 0 }
      : { opacity: 0, y: yOffset };

  const visibleState =
    variant === "image"
      ? { opacity: 1, scale: 1 }
      : variant === "fade"
      ? { opacity: 1 }
      : { opacity: 1, y: 0 };

  const combinedClassName = className
    ? `scroll-reveal-item ${className}`
    : "scroll-reveal-item";

  return (
    <motion.div
      ref={ref}
      initial={isReduced ? visibleState : hiddenState}
      animate={isReduced || hasShown ? visibleState : hiddenState}
      transition={
        isReduced
          ? { duration: 0 }
          : {
              duration: resolvedDuration,
              ease: EDITORIAL_EASE,
              delay,
            }
      }
      className={combinedClassName}
    >
      {children}
    </motion.div>
  );
}
