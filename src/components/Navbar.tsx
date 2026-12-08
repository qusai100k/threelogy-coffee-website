"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, MapPin, MessageCircle, UtensilsCrossed } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Language, TRANSLATIONS } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#story", label: t.nav.story },
    { href: "#signature", label: t.nav.signature },
    { href: "#menu", label: t.nav.menu },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#location", label: t.nav.location },
    { href: "#contact", label: t.nav.contact },
  ];

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-espresso/10 py-3 shadow-sm"
            : "bg-ivory/85 backdrop-blur-sm py-4 border-b border-espresso/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#home"
            aria-label="Threelogy Coffee - Mojopahit Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded"
          >
            <BrandLogo variant="dark" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal/85 hover:text-espresso transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-olive hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-espresso/20 bg-cream/70 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => onToggleLang("id")}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  lang === "id"
                    ? "bg-espresso text-ivory"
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
                    ? "bg-espresso text-ivory"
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-espresso text-ivory px-4 py-2 text-xs font-medium tracking-wide hover:bg-charcoal transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-lg text-espresso hover:bg-cream transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-ivory border-t border-espresso/10 px-6 py-5 space-y-3 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="text-base font-medium text-espresso py-1.5 border-b border-espresso/10 last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-ivory/95 backdrop-blur-md border-t border-espresso/15 px-3 py-2 grid grid-cols-3 gap-2 shadow-[0_-4px_20px_rgba(53,40,32,0.08)]">
        <a
          href="#menu"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-cream text-espresso py-2.5 text-xs font-semibold"
        >
          <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.nav.menu}</span>
        </a>
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-cream text-espresso py-2.5 text-xs font-semibold"
        >
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Maps</span>
        </a>
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-espresso text-ivory py-2.5 text-xs font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
