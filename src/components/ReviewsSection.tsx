import React from "react";
import { Star, ExternalLink, Quote } from "lucide-react";
import { BUSINESS_INFO, VERIFIED_REVIEWS } from "@/data/business";
import { Language, TRANSLATIONS } from "@/data/translations";
import { ScrollReveal } from "./ScrollReveal";

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  const t = TRANSLATIONS[lang].reviews;

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
                {t.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight">
                {t.title}
              </h2>
            </div>

            {/* Verified Rating Summary Card */}
            <div className="rounded-2xl bg-cream border border-espresso/15 px-6 py-4 flex items-center gap-5">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl font-semibold text-espresso">
                    {BUSINESS_INFO.rating.score.toFixed(1)}
                  </span>
                  <span className="text-sm text-charcoal/60">/ 5.0</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-espresso">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < 4 ? "fill-espresso text-espresso" : "fill-espresso/50 text-espresso"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="border-l border-espresso/15 pl-5 text-xs text-charcoal/80 space-y-1">
                <p className="font-semibold text-espresso">
                  {t.basedOn} {BUSINESS_INFO.rating.count.toLocaleString("id-ID")} {t.reviewsWord}
                </p>
                <p className="text-olive font-medium">
                  {lang === "id"
                    ? BUSINESS_INFO.rating.rankingNoteId
                    : BUSINESS_INFO.rating.rankingNoteEn}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Attributed Review Excerpts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {VERIFIED_REVIEWS.map((rev, idx) => (
            <ScrollReveal
              key={rev.id}
              delay={Math.min(idx * 0.06, 0.24)}
              yOffset={14}
              className="h-full"
            >
              <article className="h-full rounded-2xl bg-cream/45 border border-espresso/10 p-6 flex flex-col justify-between transition-colors hover:border-espresso/25">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-5 h-5 text-olive/60" aria-hidden="true" />
                    <div className="flex items-center gap-0.5 text-espresso" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-espresso" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed italic mb-5">
                    &ldquo;{lang === "id" ? rev.quoteId : rev.quoteEn}&rdquo;
                  </p>
                </div>

                <div className="pt-3.5 border-t border-espresso/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-espresso">{rev.author}</span>
                  <span className="text-charcoal/60">
                    {rev.source} · {rev.date}
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1} yOffset={10}>
          <div className="text-center">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-6 py-3 text-sm font-medium hover:bg-charcoal transition-colors"
            >
              <span>{t.viewOnMaps}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
