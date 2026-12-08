import React from "react";
import { ArrowRight, MapPin, CalendarCheck, Clock } from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-espresso"
    >
      {/* Verified authentic outdoor garden courtyard photo of Threelogy Coffee Mojopahit */}
      <img
        src="/images/hero/threelogy-garden-courtyard.jpg"
        alt="Outdoor garden courtyard with trailing green vines and threelogy wall wordmark at Threelogy Coffee Mojopahit, Surabaya"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Refined editorial scrim for contrast without hiding architectural light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/50 to-espresso/25"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-ivory/15 backdrop-blur-md border border-ivory/25 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-ivory mb-5">
            <Clock className="w-3.5 h-3.5 text-cream" aria-hidden="true" />
            <span>{t.hoursBadge}</span>
          </div>

          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-cream/90 font-medium mb-3">
            {BUSINESS_INFO.officialName} · {t.eyebrow}
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium text-ivory leading-[1.05] tracking-tight mb-5">
            {t.headline}
          </h1>

          <p className="text-base sm:text-lg text-ivory/90 leading-relaxed max-w-2xl mb-8">
            {t.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-ivory text-espresso px-6 py-3.5 text-sm font-semibold hover:bg-cream transition-colors shadow-sm"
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

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-transparent text-ivory px-6 py-3.5 text-sm font-medium hover:bg-ivory/15 transition-colors"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t.ctaReserve}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
