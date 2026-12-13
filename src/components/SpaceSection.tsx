"use client";

import React from "react";
import { Sun, Wifi, Trees, Coffee } from "lucide-react";
import { Language } from "@/data/translations";
import { useDeck } from "./DeckContext";
import { ScrollReveal } from "./ScrollReveal";

interface SpaceSectionProps {
  lang: Language;
}

export function SpaceSection({ lang }: SpaceSectionProps) {
  const { goToBlock } = useDeck();

  const copy =
    lang === "id"
      ? {
          eyebrow: "Ruang & Atmosfer",
          title: "Dirancang untuk Pagi yang Tenang hingga Obrolan Sore",
          lead: "Di Jl. Mojopahit No. 46, arsitektur Skandinavia putih bersih bertemu cahaya alami dan keteduhan tanaman tropis—menciptakan dua suasana berbeda dalam satu atap.",
          zones: [
            {
              icon: Sun,
              title: "Ruang Indoor Minimalis (AC)",
              desc: "Meja kayu terang, partisi kaca, koneksi Wi-Fi stabil, dan stop kontak untuk bekerja santai (WFC) maupun pertemuan akrab.",
            },
            {
              icon: Trees,
              title: "Taman Courtyard Outdoor",
              desc: "Area semi-outdoor rindang dengan tanaman rambat hijau dan dinding ikonik threelogy—favorit untuk menikmati kopi pagi.",
            },
            {
              icon: Coffee,
              title: "Coffee Bar & Micro Roastery",
              desc: "Tempat biji kopi disangrai dan dikalibrasi setiap hari untuk espresso, filter coffee, dan racikan susu nabati Oatside.",
            },
            {
              icon: Wifi,
              title: "Ritme Sepanjang Hari",
              desc: "Mulai pukul 07:00 WIB untuk kopi pagi & sarapan, berlanjut ke makan siang, hingga suasana santai malam hari.",
            },
          ],
          cta: "Lihat Galeri & Ulasan Tamu",
        }
      : {
          eyebrow: "The Space",
          title: "Designed for Quiet Mornings & Unhurried Afternoons",
          lead: "At Jl. Mojopahit No. 46, bright Scandinavian-minimalist architecture meets natural daylight and lush tropical greenery—offering two distinct atmospheres under one roof.",
          zones: [
            {
              icon: Sun,
              title: "Minimalist Indoor Dining (AC)",
              desc: "Light timber tables, glass partitions, reliable Wi-Fi, and power outlets tailored for remote work or unhurried catch-ups.",
            },
            {
              icon: Trees,
              title: "Shaded Garden Courtyard",
              desc: "Semi-outdoor seating framed by trailing greenery and the iconic threelogy wall—a favorite spot for morning espresso.",
            },
            {
              icon: Coffee,
              title: "Coffee Bar & Micro Roastery",
              desc: "Where beans are roasted and calibrated daily for espresso-based classics, manual filter brews, and Oatside plant-based pours.",
            },
            {
              icon: Wifi,
              title: "All-Day Café Rhythm",
              desc: "Opening at 7:00 AM for early coffee and breakfast, transitioning smoothly into lunch, afternoon sweets, and evening conversations.",
            },
          ],
          cta: "View Gallery & Guest Reviews",
        };

  return (
    <section
      id="space"
      className="min-h-[100dvh] flex items-center pt-24 pb-32 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
                {copy.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.1] mb-4">
                {copy.title}
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                {copy.lead}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-2">
              {copy.zones.map((zone, idx) => {
                const Icon = zone.icon;
                return (
                  <ScrollReveal key={zone.title} delay={0.06 * idx} yOffset={12}>
                    <div className="flex items-start gap-3.5 rounded-xl bg-ivory/80 border border-espresso/10 p-4 transition-colors hover:border-espresso/25">
                      <div className="w-9 h-9 rounded-full bg-cream border border-espresso/15 flex items-center justify-center shrink-0 text-espresso">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-espresso">
                          {zone.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed mt-0.5">
                          {zone.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal delay={0.24} yOffset={10}>
              <button
                type="button"
                onClick={() => goToBlock("gallery")}
                className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal transition-colors active:scale-[0.98]"
              >
                {copy.cta}
              </button>
            </ScrollReveal>
          </div>

          {/* Editorial Dual-Photo Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <ScrollReveal variant="image" delay={0.08}>
              <div className="group rounded-2xl overflow-hidden bg-ivory border border-espresso/10 shadow-sm sm:translate-y-6">
                <div className="overflow-hidden">
                  <img
                    src="/images/exterior/garden-courtyard.jpg"
                    alt="Threelogy Coffee Mojopahit garden courtyard seating with green vines"
                    className="w-full h-72 sm:h-96 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 text-xs text-charcoal/75 flex items-center justify-between">
                  <span className="font-semibold text-espresso">Garden Courtyard</span>
                  <span>Outdoor</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="image" delay={0.16}>
              <div className="group rounded-2xl overflow-hidden bg-ivory border border-espresso/10 shadow-sm">
                <div className="overflow-hidden">
                  <img
                    src="/images/interior/threelogy-main-dining.jpg"
                    alt="Threelogy Coffee Mojopahit white minimalist indoor dining room"
                    className="w-full h-72 sm:h-96 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 text-xs text-charcoal/75 flex items-center justify-between">
                  <span className="font-semibold text-espresso">Main Dining Room</span>
                  <span>Indoor AC</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
