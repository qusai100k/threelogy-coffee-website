"use client";

import React, { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Language } from "@/data/translations";
import { DeckProvider, useDeck } from "@/components/DeckContext";
import { MotionReveal } from "@/components/MotionReveal";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { HeroSection } from "@/components/HeroSection";
import { OurStorySection } from "@/components/OurStorySection";
import { SignatureCollectionSection } from "@/components/SignatureCollectionSection";
import { MenuSection } from "@/components/MenuSection";
import { SpaceSection } from "@/components/SpaceSection";
import { GallerySection } from "@/components/GallerySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { EventsSection } from "@/components/EventsSection";
import { LocationSection } from "@/components/LocationSection";
import { ContactReservationSection } from "@/components/ContactReservationSection";
import { Footer } from "@/components/Footer";

function HorizontalExperience({
  lang,
  onToggleLang,
}: {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}) {
  const { containerRef } = useDeck();

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    const panel = (e.target as HTMLElement)?.closest("[data-deck-panel]") as HTMLElement | null;
    if (panel) {
      const canScrollDown = panel.scrollTop + panel.clientHeight < panel.scrollHeight - 4;
      const canScrollUp = panel.scrollTop > 4;
      if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
        return;
      }
    }

    if (Math.abs(e.deltaY) > 0) {
      container.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="h-[100dvh] w-screen overflow-hidden flex flex-col bg-ivory text-charcoal">
      <Navbar lang={lang} onToggleLang={onToggleLang} />

      <main
        ref={containerRef}
        onWheel={handleWheel}
        className="flex-1 flex flex-row w-screen h-[100dvh] overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-none"
      >
        {/* BLOCK 01 — HERO */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto scrollbar-none bg-espresso"
        >
          <HeroSection lang={lang} />
        </div>

        {/* BLOCK 02 — OUR STORY */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto scrollbar-none bg-ivory shadow-[-20px_0_50px_rgba(53,40,32,0.10)]"
        >
          <MotionReveal blockId="story">
            <OurStorySection lang={lang} />
          </MotionReveal>
        </div>

        {/* BLOCK 03 — SIGNATURE COLLECTION */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto scrollbar-none bg-cream shadow-[-20px_0_50px_rgba(53,40,32,0.10)]"
        >
          <MotionReveal blockId="signature">
            <SignatureCollectionSection lang={lang} />
          </MotionReveal>
        </div>

        {/* BLOCK 04 — FULL MENU */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto bg-ivory pb-24 shadow-[-20px_0_50px_rgba(53,40,32,0.10)]"
        >
          <MotionReveal blockId="menu">
            <MenuSection lang={lang} />
          </MotionReveal>
        </div>

        {/* BLOCK 05 — THE SPACE */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto scrollbar-none bg-cream shadow-[-20px_0_50px_rgba(53,40,32,0.10)]"
        >
          <MotionReveal blockId="space">
            <SpaceSection lang={lang} />
          </MotionReveal>
        </div>

        {/* BLOCK 06 — GALLERY, GUEST REVIEWS & WHAT'S HAPPENING */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto bg-ivory pb-24 shadow-[-20px_0_50px_rgba(53,40,32,0.10)]"
        >
          <MotionReveal blockId="gallery">
            <GallerySection lang={lang} />
            <ReviewsSection lang={lang} />
            <EventsSection lang={lang} />
          </MotionReveal>
        </div>

        {/* BLOCK 07 — VISIT US (LOCATION, HOURS, WHATSAPP & RESERVATIONS) */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto bg-cream pb-24 shadow-[-20px_0_50px_rgba(53,40,32,0.10)]"
        >
          <MotionReveal blockId="location">
            <LocationSection lang={lang} />
            <ContactReservationSection lang={lang} />
          </MotionReveal>
        </div>

        {/* BLOCK 08 — FOOTER */}
        <div
          data-deck-panel
          className="w-screen h-[100dvh] shrink-0 snap-start overflow-y-auto scrollbar-none bg-espresso shadow-[-20px_0_50px_rgba(53,40,32,0.16)]"
        >
          <MotionReveal blockId="footer">
            <Footer lang={lang} />
          </MotionReveal>
        </div>
      </main>

      <BottomNav lang={lang} />
    </div>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<Language>("id");

  useEffect(() => {
    const saved = window.localStorage.getItem("threelogy_lang");
    if (saved === "id" || saved === "en") {
      setLang(saved);
    }
  }, []);

  const handleToggleLang = (nextLang: Language) => {
    setLang(nextLang);
    window.localStorage.setItem("threelogy_lang", nextLang);
    document.documentElement.lang = nextLang;
  };

  return (
    <MotionConfig reducedMotion="user">
      <DeckProvider>
        <HorizontalExperience lang={lang} onToggleLang={handleToggleLang} />
      </DeckProvider>
    </MotionConfig>
  );
}
