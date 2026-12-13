"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";
import { EDITORIAL_EASE, MOTION_DURATION } from "@/lib/motion";
import { useDeck } from "./DeckContext";

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = TRANSLATIONS[lang].hero;
  const { containerRef, goToBlock } = useDeck();
  const [scrollX, setScrollX] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const framerReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const container = containerRef.current;
    if (!container) {
      return () => mq.removeEventListener("change", onMqChange);
    }

    let rafId = 0;
    const onScroll = () => {
      if (mq.matches) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollX(Math.min(container.scrollLeft, 1400));
      });
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMqChange);
      cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  const isReduced = reducedMotion || Boolean(framerReducedMotion);

  const imageTransform = isReduced
    ? "none"
    : `translate3d(${-scrollX * 0.12}px, 0, 0) scale(${1 + scrollX * 0.00008})`;

  const makeEntrance = (delay: number, y = 14) => ({
    initial: isReduced ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: isReduced
      ? { duration: 0 }
      : { duration: MOTION_DURATION.reveal, ease: EDITORIAL_EASE, delay },
  });

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-end pb-32 sm:pb-28 lg:pb-24 pt-28 overflow-hidden bg-espresso"
    >
      {/* Initial scale settle wrapper (1.05 -> 1.0) layered cleanly with horizontal scroll parallax */}
      <motion.div
        initial={isReduced ? { scale: 1 } : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={
          isReduced
            ? { duration: 0 }
            : { duration: MOTION_DURATION.heroImage, ease: EDITORIAL_EASE }
        }
        className="hero-motion-image absolute inset-0 w-full h-full will-change-transform"
      >
        {/* Verified authentic outdoor garden courtyard photo with subtle horizontal parallax */}
        <img
          src="/images/hero/threelogy-garden-courtyard.jpg"
          alt="Outdoor garden courtyard with trailing green vines and threelogy wall wordmark at Threelogy Coffee Mojopahit, Surabaya"
          style={{ transform: imageTransform }}
          className="hero-motion-image w-full h-full object-cover object-center will-change-transform"
        />
      </motion.div>

      {/* Refined editorial scrims: bottom-up grounding + subtle left-side readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-espresso/92 via-espresso/55 to-espresso/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-espresso/55 via-espresso/25 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            {...makeEntrance(0.05, 10)}
            className="hero-motion-item inline-flex items-center gap-2 rounded-full bg-espresso/55 backdrop-blur-md border border-ivory/30 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-ivory mb-4"
          >
            <Clock className="w-3.5 h-3.5 text-cream" aria-hidden="true" />
            <span>{t.hoursBadge}</span>
          </motion.div>

          <motion.p
            {...makeEntrance(0.12, 12)}
            className="hero-motion-item text-xs sm:text-sm uppercase tracking-[0.22em] text-ivory/95 font-medium mb-3 drop-shadow-[0_1px_2px_rgba(53,40,32,0.45)]"
          >
            {BUSINESS_INFO.officialName} · {t.eyebrow}
          </motion.p>

          <motion.h1
            {...makeEntrance(0.18, 18)}
            className="hero-motion-item font-serif text-4xl sm:text-6xl lg:text-7xl font-medium text-ivory leading-[1.04] tracking-tight mb-5"
          >
            {t.headline}
          </motion.h1>

          <motion.p
            {...makeEntrance(0.26, 14)}
            className="hero-motion-item text-base sm:text-lg text-ivory/90 leading-relaxed max-w-2xl mb-8"
          >
            {t.subheadline}
          </motion.p>

          <motion.div
            {...makeEntrance(0.34, 12)}
            className="hero-motion-item flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                goToBlock("menu");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-ivory text-espresso px-7 py-3.5 text-sm font-semibold hover:bg-cream transition-colors shadow-sm"
            >
              <span>{t.ctaMenu}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-ivory/10 backdrop-blur-sm text-ivory px-6 py-3.5 text-sm font-medium hover:bg-ivory/20 transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{t.ctaDirections}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
