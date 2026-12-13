"use client";

import React from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Language } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";
import { useDeck, BLOCK_ORDER } from "./DeckContext";

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const { activeBlock, activeIndex, goToBlock } = useDeck();
  const isDarkSlide = activeBlock === "home" || activeBlock === "footer";

  const handleGoToEvents = () => {
    goToBlock("gallery");
    setTimeout(() => {
      document.getElementById("whats-happening")?.scrollIntoView({ behavior: "smooth" });
    }, 350);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[85] transition-all duration-300 ${
        isDarkSlide
          ? "bg-gradient-to-b from-espresso/65 to-transparent py-4"
          : "bg-ivory/90 backdrop-blur-md border-b border-espresso/10 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goToBlock("home");
          }}
          aria-label="Threelogy Coffee - Mojopahit Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded"
        >
          <BrandLogo variant={isDarkSlide ? "light" : "dark"} />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Subtle Editorial Chapter Indicator */}
          <span
            aria-label={`Section ${activeIndex + 1} of ${BLOCK_ORDER.length}`}
            className={`hidden md:inline-block text-[11px] font-mono tracking-widest ${
              isDarkSlide ? "text-ivory/75" : "text-charcoal/60"
            }`}
          >
            0{activeIndex + 1} / 0{BLOCK_ORDER.length}
          </span>

          {/* Non-crowding What's Happening shortcut */}
          <button
            type="button"
            onClick={handleGoToEvents}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors border ${
              isDarkSlide
                ? "border-ivory/25 bg-espresso/40 text-ivory hover:bg-ivory/20 backdrop-blur-md"
                : "border-espresso/20 bg-cream/80 text-espresso hover:bg-cream"
            }`}
          >
            <Sparkles className="w-3 h-3 text-olive" aria-hidden="true" />
            <span className="hidden sm:inline">
              {lang === "id" ? "Berita & Acara" : "What's Happening"}
            </span>
            <span className="sm:hidden">{lang === "id" ? "Acara" : "News"}</span>
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold border transition-colors ${
              isDarkSlide
                ? "border-ivory/25 bg-espresso/40 backdrop-blur-md"
                : "border-espresso/20 bg-cream/70"
            }`}
          >
            <button
              type="button"
              onClick={() => onToggleLang("id")}
              className={`px-2.5 py-1 rounded-full transition-colors ${
                lang === "id"
                  ? isDarkSlide
                    ? "bg-ivory text-espresso"
                    : "bg-espresso text-ivory"
                  : isDarkSlide
                  ? "text-ivory/80 hover:text-ivory"
                  : "text-charcoal/70 hover:text-espresso"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`px-2.5 py-1 rounded-full transition-colors ${
                lang === "en"
                  ? isDarkSlide
                    ? "bg-ivory text-espresso"
                    : "bg-espresso text-ivory"
                  : isDarkSlide
                  ? "text-ivory/80 hover:text-ivory"
                  : "text-charcoal/70 hover:text-espresso"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
              isDarkSlide
                ? "bg-ivory/15 backdrop-blur-md border border-ivory/30 text-ivory hover:bg-ivory/25"
                : "bg-espresso text-ivory hover:bg-charcoal"
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
