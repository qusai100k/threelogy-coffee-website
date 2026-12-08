"use client";

import React, { useState, useEffect } from "react";
import { Language } from "@/data/translations";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OurStorySection } from "@/components/OurStorySection";
import { SignatureCollectionSection } from "@/components/SignatureCollectionSection";
import { MenuSection } from "@/components/MenuSection";
import { GallerySection } from "@/components/GallerySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { LocationSection } from "@/components/LocationSection";
import { ContactReservationSection } from "@/components/ContactReservationSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("id");

  useEffect(() => {
    const saved = window.localStorage.getItem("threelogy_lang");
    if (saved === "id" || saved === "en") {
      setLang(saved);
    }
  }, []);

  const handleToggleLang = (nextLang: Language) => {
    setLang(nextLang);
    window.localStorage.setItem("threelogy_lang", nextLang);
    document.documentElement.lang = nextLang;
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar lang={lang} onToggleLang={handleToggleLang} />
      <main className="flex-1">
        <HeroSection lang={lang} />
        <OurStorySection lang={lang} />
        <SignatureCollectionSection lang={lang} />
        <MenuSection lang={lang} />
        <GallerySection lang={lang} />
        <ReviewsSection lang={lang} />
        <LocationSection lang={lang} />
        <ContactReservationSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
