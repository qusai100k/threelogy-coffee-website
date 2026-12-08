import React from "react";
import { Language, TRANSLATIONS } from "@/data/translations";

interface OurStorySectionProps {
  lang: Language;
}

export function OurStorySection({ lang }: OurStorySectionProps) {
  const t = TRANSLATIONS[lang].story;

  return (
    <section id="story" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Asymmetric Editorial Photo Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden bg-cream shadow-sm border border-espresso/10">
              <img
                src="/images/interior/threelogy-main-dining.jpg"
                alt="Bright white Scandinavian minimalist interior dining room at Threelogy Coffee Mojopahit, Surabaya"
                className="w-full h-[360px] sm:h-[460px] object-cover"
              />
              <div className="px-5 py-3.5 bg-cream/95 border-t border-espresso/10 flex items-center justify-between text-xs text-charcoal/75">
                <span>Interior Ruang Utama · Jl. Mojopahit No. 46</span>
                <span className="font-medium text-olive">Indoor AC &amp; Garden</span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.12] mb-6">
              {t.title}
            </h2>

            <div className="space-y-4 text-charcoal/85 text-base leading-relaxed mb-8">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-espresso/15">
              {t.highlights.map((item) => (
                <div key={item.label} className="bg-cream/60 rounded-xl p-4 border border-espresso/10">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-olive font-semibold mb-1">
                    {item.label}
                  </p>
                  <p className="font-serif text-xl font-semibold text-espresso">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
