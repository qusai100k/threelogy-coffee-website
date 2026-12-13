"use client";

import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, formatIdr } from "@/data/menu";
import { Language, TRANSLATIONS } from "@/data/translations";
import { useDeck } from "./DeckContext";
import { ScrollReveal } from "./ScrollReveal";

interface SignatureCollectionSectionProps {
  lang: Language;
}

export function SignatureCollectionSection({ lang }: SignatureCollectionSectionProps) {
  const t = TRANSLATIONS[lang].signature;
  const { goToBlock } = useDeck();
  const signatures = MENU_ITEMS.filter((item) => item.isSignature);

  const getCategoryLabel = (catId: string) => {
    const found = MENU_CATEGORIES.find((c) => c.id === catId);
    return found ? (lang === "id" ? found.labelId : found.labelEn) : catId;
  };

  return (
    <section
      id="signature"
      className="min-h-[100dvh] flex flex-col justify-center pt-24 pb-32 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
                {t.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight mb-4">
                {t.title}
              </h2>
              <p className="text-charcoal/80 text-base leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                goToBlock("menu");
              }}
              className="group inline-flex items-center gap-2 self-start md:self-end rounded-full bg-espresso text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal transition-colors"
            >
              <span>{t.viewFullMenu}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {signatures.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delay={Math.min(idx * 0.05, 0.25)}
              className="h-full"
            >
              <article className="group h-full rounded-2xl bg-ivory border border-espresso/10 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-espresso/25">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-olive bg-olive/10 px-3 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      {getCategoryLabel(item.category)}
                    </span>
                    <span className="font-serif text-sm italic text-charcoal/50">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-espresso mb-2.5 group-hover:text-olive transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-sm text-charcoal/80 leading-relaxed mb-6">
                    {lang === "id" ? item.descriptionId : item.descriptionEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-espresso/10 flex items-center justify-between">
                  <span className="text-sm font-semibold text-espresso">
                    {item.priceIdr !== null ? formatIdr(item.priceIdr) : t.askInStore}
                  </span>
                  {item.dietary && item.dietary.length > 0 && (
                    <span className="text-[11px] font-medium text-olive border border-olive/30 rounded-full px-2.5 py-0.5">
                      {item.dietary[0]}
                    </span>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
