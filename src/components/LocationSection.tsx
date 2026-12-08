import React from "react";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Language, TRANSLATIONS } from "@/data/translations";

interface LocationSectionProps {
  lang: Language;
}

export function LocationSection({ lang }: LocationSectionProps) {
  const t = TRANSLATIONS[lang].location;

  return (
    <section id="location" className="py-20 sm:py-28 bg-cream/60 border-y border-espresso/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
                {t.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight mb-8">
                {t.title}
              </h2>

              <div className="space-y-6">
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

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-ivory border border-espresso/15 flex items-center justify-center shrink-0 text-espresso">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-olive font-semibold mb-1">
                      {t.hoursLabel}
                    </p>
                    <p className="text-sm sm:text-base text-charcoal">
                      {lang === "id"
                        ? BUSINESS_INFO.hours.daysId
                        : BUSINESS_INFO.hours.daysEn}
                    </p>
                    <p className="text-sm font-semibold text-espresso mt-0.5">
                      {BUSINESS_INFO.hours.time}
                    </p>
                  </div>
                </div>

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
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-espresso/15 space-y-4">
              <p className="text-xs text-charcoal/75 leading-relaxed">
                {t.parkingNote}
              </p>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-6 py-3.5 text-sm font-semibold hover:bg-charcoal transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>{t.directionsCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full h-[360px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-espresso/15 bg-ivory shadow-sm">
              <iframe
                title="Google Maps — Threelogy Coffee Mojopahit Surabaya"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
