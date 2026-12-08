import React from "react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS_INFO } from "@/data/business";
import { Language, TRANSLATIONS } from "@/data/translations";

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-espresso text-ivory pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-cream/80 font-semibold">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-ivory/85">
              <li>
                <a href="#story" className="hover:text-cream transition-colors">
                  {t.nav.story}
                </a>
              </li>
              <li>
                <a href="#signature" className="hover:text-cream transition-colors">
                  {t.nav.signature}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-cream transition-colors">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-cream transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-cream transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-ivory/85">
            <h4 className="text-xs uppercase tracking-[0.2em] text-cream/80 font-semibold">
              {t.footer.visitUs}
            </h4>
            <p className="leading-relaxed">{BUSINESS_INFO.address.full}</p>
            <p className="text-cream font-medium">{BUSINESS_INFO.hours.time}</p>
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="underline underline-offset-4 hover:text-cream"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-cream"
              >
                {BUSINESS_INFO.instagramHandle}
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-cream"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/65">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.officialName}.
          </p>
          <p className="max-w-xl">{t.footer.attributionNote}</p>
        </div>
      </div>
    </footer>
  );
}
