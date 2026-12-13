import React from "react";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Language, TRANSLATIONS } from "@/data/translations";
import { ScrollReveal } from "./ScrollReveal";

interface LocationSectionProps {
  lang: Language;
}

export function LocationSection({ lang }: LocationSectionProps) {
  const t = TRANSLATIONS[lang].location;

  return (
    <section id="location" className="py-20 sm:py-28 bg-cream border-t border-espresso/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <ScrollReveal>
                <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
                  {t.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight mb-8">
                  {t.title}
                </h2>
              </ScrollReveal>

              <div className="space-y-6">
                <ScrollReveal delay={0.05} yOffset={12}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-ivory border border-espresso/15 flex items-center justify-center shrink-0 text-espresso">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-olive font-semibold mb-1">
                        {t.addressLabel}
                      </p>
                      <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                        {BUSINESS_INFO.address.full}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.11} yOffset={12}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-ivory border border-espresso/15 flex items-center justify-center shrink-0 text-espresso">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-olive font-semibold">
                        {t.hoursLabel}
                      </p>
                      <p className="text-sm text-charcoal">
                        <span className="font-medium">
                          {lang === "id"
                            ? BUSINESS_INFO.hours.weekdaysLabelId
                            : BUSINESS_INFO.hours.weekdaysLabelEn}
                          :
                        </span>{" "}
                        <span className="font-semibold text-espresso">
                          {BUSINESS_INFO.hours.weekdaysTime}
                        </span>
                      </p>
                      <p className="text-sm text-charcoal">
                        <span className="font-medium">
                          {lang === "id"
                            ? BUSINESS_INFO.hours.weekendLabelId
                            : BUSINESS_INFO.hours.weekendLabelEn}
                          :
                        </span>{" "}
                        <span className="font-semibold text-espresso">
                          {BUSINESS_INFO.hours.weekendTime}
                        </span>
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.17} yOffset={12}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-ivory border border-espresso/15 flex items-center justify-center shrink-0 text-espresso">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-olive font-semibold mb-1">
                        {t.phoneLabel}
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-sm sm:text-base font-semibold text-espresso hover:text-olive underline underline-offset-4 transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            <ScrollReveal delay={0.22} yOffset={10}>
              <div className="mt-8 pt-6 border-t border-espresso/15 space-y-4">
                <p className="text-xs text-charcoal/75 leading-relaxed">
                  {t.parkingNote}
                </p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-6 py-3.5 text-sm font-semibold hover:bg-charcoal transition-colors active:scale-[0.98]"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>{t.directionsCta}</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal variant="fade" delay={0.12} className="h-full">
              <div className="w-full h-[360px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-espresso/15 bg-ivory shadow-sm">
                <iframe
                  title="Google Maps — Threelogy Coffee Mojopahit Surabaya"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
