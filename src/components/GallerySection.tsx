"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Expand } from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { EDITORIAL_EASE, MOTION_DURATION } from "@/lib/motion";
import { ScrollReveal } from "./ScrollReveal";

interface GallerySectionProps {
  lang: Language;
}

interface GalleryItem {
  id: string;
  src?: string;
  titleId: string;
  titleEn: string;
  captionId: string;
  captionEn: string;
  credit?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "garden-courtyard",
    src: "/images/exterior/garden-courtyard.jpg",
    titleId: "Taman Outdoor & Dinding Ikonik",
    titleEn: "Outdoor Garden Courtyard",
    captionId:
      "Area duduk semi-outdoor dengan tanaman rambat hijau dan logo dinding threelogy.",
    captionEn:
      "Shaded courtyard seating framed by trailing greenery and the iconic threelogy wall mark.",
    credit: "Grace & Felicia / Kompasiana",
  },
  {
    id: "main-dining",
    src: "/images/interior/threelogy-main-dining.jpg",
    titleId: "Ruang Makan Minimalis Indoor",
    titleEn: "Bright Minimalist Interior",
    captionId:
      "Interior Skandinavia serba putih yang terang, tenang, dan nyaman untuk bersantap atau bekerja.",
    captionEn:
      "Sunlit Scandinavian-minimalist interior designed for relaxed dining and remote work.",
    credit: "Neohistoria / Promedia",
  },
  {
    id: "slot-coffee-bar",
    titleId: "Bar Kopi & Penyeduhan",
    titleEn: "Coffee Bar & Espresso Craft",
    captionId: "Slot disiapkan untuk foto autentik barista & racikan kopi Mojopahit.",
    captionEn: "Reserved for authentic barista & espresso bar photography.",
  },
  {
    id: "slot-signature-dishes",
    titleId: "Sajian Brunch & Hidangan Utama",
    titleEn: "Brunch & Signature Plates",
    captionId: "Slot disiapkan untuk foto resmi Shakshuka, Burger, dan Pasta.",
    captionEn: "Reserved for official Shakshuka, Burger, and Pasta photography.",
  },
  {
    id: "slot-desserts",
    titleId: "Pencuci Mulut & Minuman Segar",
    titleEn: "Desserts & Refreshments",
    captionId: "Slot disiapkan untuk foto Buttermilk Churros, Waffle, dan Cold-Pressed Juice.",
    captionEn: "Reserved for official Buttermilk Churros, Waffle, and Cold-Pressed Juice photos.",
  },
];

export function GallerySection({ lang }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const t = TRANSLATIONS[lang].gallery;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-cream border-t border-espresso/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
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
        </ScrollReveal>

        {/* Verified Authentic Photography (Large Editorial Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {GALLERY_ITEMS.filter((item) => item.src).map((item, idx) => (
            <ScrollReveal key={item.id} variant="image" delay={idx * 0.08}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group relative w-full text-left rounded-2xl overflow-hidden bg-ivory border border-espresso/10 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
              >
                <div className="relative h-72 sm:h-96 overflow-hidden">
                  <img
                    src={item.src}
                    alt={lang === "id" ? item.titleId : item.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-ivory/90 text-espresso shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      {lang === "id" ? item.titleId : item.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/75 mt-1">
                      {lang === "id" ? item.captionId : item.captionEn}
                    </p>
                  </div>
                  {item.credit && (
                    <span className="shrink-0 text-[11px] text-olive font-medium">
                      {item.credit}
                    </span>
                  )}
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        {/* Owner-Ready Photo Slots (Strict No-Fake-Stock Policy) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_ITEMS.filter((item) => !item.src).map((slot, idx) => (
            <ScrollReveal key={slot.id} delay={idx * 0.06} yOffset={12} className="h-full">
              <div className="h-full rounded-2xl border border-dashed border-espresso/25 bg-ivory/80 p-6 flex flex-col justify-between min-h-[190px]">
                <div className="flex items-center justify-between text-olive mb-4">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                  <span className="text-[10px] uppercase tracking-[0.18em] font-semibold bg-olive/10 px-2.5 py-1 rounded-full">
                    {t.ownerSlotTitle}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-espresso mb-1.5">
                    {lang === "id" ? slot.titleId : slot.titleEn}
                  </h3>
                  <p className="text-xs text-charcoal/75 leading-relaxed">
                    {lang === "id" ? slot.captionId : slot.captionEn}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && selected.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.micro }}
            role="dialog"
            aria-modal="true"
            aria-label={lang === "id" ? selected.titleId : selected.titleEn}
            className="fixed inset-0 z-[100] bg-espresso/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: MOTION_DURATION.modal, ease: EDITORIAL_EASE }}
              className="relative max-w-4xl w-full bg-ivory rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-ivory/90 text-espresso flex items-center justify-center hover:bg-cream transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.src}
                alt={lang === "id" ? selected.titleId : selected.titleEn}
                className="w-full max-h-[75vh] object-contain bg-espresso/5"
              />
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    {lang === "id" ? selected.titleId : selected.titleEn}
                  </h3>
                  <p className="text-sm text-charcoal/80 mt-1">
                    {lang === "id" ? selected.captionId : selected.captionEn}
                  </p>
                </div>
                {selected.credit && (
                  <span className="text-xs text-olive font-medium shrink-0">
                    {selected.credit}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
