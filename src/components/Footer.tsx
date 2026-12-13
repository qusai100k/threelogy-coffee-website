import React from "react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS_INFO } from "@/data/business";
import { Language, TRANSLATIONS } from "@/data/translations";
import { useDeck, BlockId } from "./DeckContext";
import { ScrollReveal } from "./ScrollReveal";

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const { goToBlock } = useDeck();

  const handleLink = (e: React.MouseEvent, id: BlockId) => {
    e.preventDefault();
    goToBlock(id);
  };

  return (
    <footer className="min-h-[100dvh] flex flex-col justify-center bg-espresso text-ivory pt-24 pb-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          <div className="md:col-span-5">
            <ScrollReveal yOffset={12}>
              <div className="space-y-4">
                <BrandLogo variant="light" />
                <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
                  {t.footer.tagline}
                </p>
                <p className="text-xs italic text-cream/75">
                  &ldquo;{BUSINESS_INFO.roasteryMotto}&rdquo;
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="md:col-span-3">
            <ScrollReveal delay={0.06} yOffset={12}>
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-[0.2em] text-cream/80 font-semibold">
                  {t.footer.quickLinks}
                </h4>
                <ul className="space-y-2 text-sm text-ivory/85">
                  <li>
                    <a
                      href="#story"
                      onClick={(e) => handleLink(e, "story")}
                      className="hover:text-cream transition-colors"
                    >
                      {t.nav.story}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#signature"
                      onClick={(e) => handleLink(e, "signature")}
                      className="hover:text-cream transition-colors"
                    >
                      {t.nav.signature}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#menu"
                      onClick={(e) => handleLink(e, "menu")}
                      className="hover:text-cream transition-colors"
                    >
                      {t.nav.menu}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#space"
                      onClick={(e) => handleLink(e, "space")}
                      className="hover:text-cream transition-colors"
                    >
                      {lang === "id" ? "Ruang & Suasana" : "The Space"}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gallery"
                      onClick={(e) => handleLink(e, "gallery")}
                      className="hover:text-cream transition-colors"
                    >
                      {t.nav.gallery}
                    </a>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <div className="md:col-span-4">
            <ScrollReveal delay={0.12} yOffset={12}>
              <div className="space-y-3 text-sm text-ivory/85">
                <h4 className="text-xs uppercase tracking-[0.2em] text-cream/80 font-semibold">
                  {t.footer.visitUs}
                </h4>
                <p className="leading-relaxed">{BUSINESS_INFO.address.full}</p>
                <p className="text-cream font-medium text-xs sm:text-sm">
                  {lang === "id"
                    ? BUSINESS_INFO.hours.summaryId
                    : BUSINESS_INFO.hours.summaryEn}
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="underline underline-offset-4 hover:text-cream transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-cream transition-colors"
                  >
                    {BUSINESS_INFO.instagramHandle}
                  </a>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-cream transition-colors"
                  >
                    Google Maps
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal delay={0.18} yOffset={8}>
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/65">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.officialName}.
            </p>
            <p className="max-w-xl">{t.footer.attributionNote}</p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
