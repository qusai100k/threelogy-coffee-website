import React from "react";
import { Instagram } from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";
import { ScrollReveal } from "./ScrollReveal";

interface OurStorySectionProps {
  lang: Language;
}

export function OurStorySection({ lang }: OurStorySectionProps) {
  const t = TRANSLATIONS[lang].story;

  return (
    <section
      id="story"
      className="min-h-screen flex items-center py-20 sm:py-24 bg-ivory border-t border-espresso/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Asymmetric Editorial Photo Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <ScrollReveal variant="image">
              <div className="group relative rounded-2xl overflow-hidden bg-cream shadow-sm border border-espresso/10">
                <div className="overflow-hidden">
                  <img
                    src="/images/interior/threelogy-main-dining.jpg"
                    alt="Bright white Scandinavian minimalist interior dining room at Threelogy Coffee Mojopahit, Surabaya"
                    className="w-full h-[340px] sm:h-[460px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="px-5 py-3.5 bg-cream/95 border-t border-espresso/10 flex items-center justify-between text-xs text-charcoal/75">
                  <span>Interior Ruang Utama · Jl. Mojopahit No. 46</span>
                  <span className="font-medium text-olive">Indoor AC &amp; Garden</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <ScrollReveal delay={0.05}>
              <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
                {t.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.12] mb-6">
                {t.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="space-y-4 text-charcoal/85 text-base leading-relaxed mb-7">
                <p>{t.p1}</p>
                <p>{t.p2}</p>
                <p>{t.p3}</p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-espresso/15 mb-6">
              {t.highlights.map((item, idx) => (
                <ScrollReveal key={item.label} delay={0.16 + idx * 0.06} yOffset={12}>
                  <div className="bg-cream/60 rounded-xl p-4 border border-espresso/10 h-full">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-olive font-semibold mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif text-xl font-semibold text-espresso">
                      {item.value}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.28} yOffset={10}>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/25 bg-cream/70 px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{t.instagramCta}</span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
