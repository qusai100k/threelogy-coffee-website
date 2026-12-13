"use client";

import React, { useState } from "react";
import { MessageCircle, Phone, Instagram, Send } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Language, TRANSLATIONS } from "@/data/translations";
import { ScrollReveal } from "./ScrollReveal";

interface ContactReservationSectionProps {
  lang: Language;
}

export function ContactReservationSection({
  lang,
}: ContactReservationSectionProps) {
  const t = TRANSLATIONS[lang].contact;

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState<"any" | "indoor" | "outdoor">("any");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const seatingLabel = t.seatingOptions[seating];
    const message =
      lang === "id"
        ? `Halo Threelogy Coffee Mojopahit, saya ingin menanyakan ketersediaan reservasi meja:\n\n• Nama: ${name}\n• Tanggal: ${date}\n• Jam: ${time} WIB\n• Jumlah Tamu: ${guests} orang\n• Area: ${seatingLabel}${
            notes ? `\n• Catatan: ${notes}` : ""
          }\n\nTerima kasih.`
        : `Hello Threelogy Coffee Mojopahit, I would like to inquire about table availability:\n\n• Name: ${name}\n• Date: ${date}\n• Time: ${time} WIB\n• Guests: ${guests}\n• Seating: ${seatingLabel}${
            notes ? `\n• Notes: ${notes}` : ""
          }\n\nThank you.`;

    const waUrl = `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-ivory pb-28 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <div>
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

            <div className="space-y-3 pt-2">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-espresso text-ivory px-5 py-4 hover:bg-charcoal transition-all active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-3 font-medium text-sm">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>{t.whatsappDirect}</span>
                </span>
                <span className="text-xs text-cream/80">{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center justify-between rounded-xl bg-cream/80 border border-espresso/15 text-espresso px-5 py-4 hover:bg-cream transition-all active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-3 font-medium text-sm">
                  <Phone className="w-5 h-5 text-olive" aria-hidden="true" />
                  <span>{t.callDirect}</span>
                </span>
                <span className="text-xs text-charcoal/75">{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-cream/80 border border-espresso/15 text-espresso px-5 py-4 hover:bg-cream transition-all active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-3 font-medium text-sm">
                  <Instagram className="w-5 h-5 text-olive" aria-hidden="true" />
                  <span>{t.instagramDirect}</span>
                </span>
                <span className="text-xs text-charcoal/75">Instagram</span>
              </a>
            </div>
          </div>

          {/* WhatsApp Reservation Inquiry Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.1} yOffset={14}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-cream/65 border border-espresso/15 p-6 sm:p-8 space-y-5"
            >
              <h3 className="font-serif text-2xl font-semibold text-espresso">
                {t.formTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full rounded-xl bg-ivory border border-espresso/20 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-olive"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5"
                  >
                    {t.guestsLabel}
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl bg-ivory border border-espresso/20 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-olive"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                      <option key={num} value={String(num)}>
                        {num} {lang === "id" ? "orang" : num === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5"
                  >
                    {t.dateLabel}
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl bg-ivory border border-espresso/20 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-olive"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5"
                  >
                    {t.timeLabel}
                  </label>
                  <input
                    id="res-time"
                    type="time"
                    required
                    min="07:00"
                    max="21:30"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl bg-ivory border border-espresso/20 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-olive"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-seating"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5"
                >
                  {t.seatingLabel}
                </label>
                <select
                  id="res-seating"
                  value={seating}
                  onChange={(e) =>
                    setSeating(e.target.value as "any" | "indoor" | "outdoor")
                  }
                  className="w-full rounded-xl bg-ivory border border-espresso/20 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-olive"
                >
                  <option value="any">{t.seatingOptions.any}</option>
                  <option value="indoor">{t.seatingOptions.indoor}</option>
                  <option value="outdoor">{t.seatingOptions.outdoor}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5"
                >
                  {t.notesLabel}
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full rounded-xl bg-ivory border border-espresso/20 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-olive resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-espresso text-ivory px-7 py-3.5 text-sm font-semibold hover:bg-charcoal transition-all active:scale-[0.98]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t.submitBtn}</span>
              </button>

              <p className="text-xs text-charcoal/70 leading-relaxed">
                {t.disclaimer}
              </p>
            </form>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
