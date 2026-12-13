"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalCardCarouselProps {
  children: React.ReactNode;
  ariaLabel: string;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
}

export function HorizontalCardCarousel({
  children,
  ariaLabel,
  prevLabel = "Previous",
  nextLabel = "Next",
  className = "",
}: HorizontalCardCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [updateScrollState, children]);

  const scrollByStep = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard
      ? firstCard.offsetWidth + 20
      : Math.max(track.clientWidth * 0.75, 280);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      scrollByStep(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      scrollByStep(1);
    }
  };

  return (
    <div
      data-inner-carousel
      onKeyDown={handleKeyDown}
      className={`relative ${className}`}
    >
      {/* Previous Control */}
      <button
        type="button"
        onClick={() => scrollByStep(-1)}
        disabled={!canScrollPrev}
        aria-label={prevLabel}
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-ivory/95 backdrop-blur-sm border border-espresso/20 text-espresso shadow-md hover:bg-espresso hover:text-ivory active:scale-95 disabled:opacity-0 disabled:pointer-events-none transition-all duration-200 absolute left-2 top-1/2 -translate-y-1/2 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Scrollable Snap Track */}
      <div
        ref={trackRef}
        data-inner-carousel-track
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth scrollbar-none overscroll-x-contain pb-2 -mx-1 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso/40 rounded-2xl"
      >
        {children}
      </div>

      {/* Next Control */}
      <button
        type="button"
        onClick={() => scrollByStep(1)}
        disabled={!canScrollNext}
        aria-label={nextLabel}
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-ivory/95 backdrop-blur-sm border border-espresso/20 text-espresso shadow-md hover:bg-espresso hover:text-ivory active:scale-95 disabled:opacity-0 disabled:pointer-events-none transition-all duration-200 absolute right-2 top-1/2 -translate-y-1/2 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
      >
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
