"use client";

import React, { useState, useMemo } from "react";
import { Search, ExternalLink, Info, Utensils } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  formatIdr,
} from "@/data/menu";
import { Language, TRANSLATIONS } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";

interface MenuSectionProps {
  lang: Language;
}

export function MenuSection({ lang }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const t = TRANSLATIONS[lang].menu;
  const sigT = TRANSLATIONS[lang].signature;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.descriptionId.toLowerCase().includes(q) ||
        item.descriptionEn.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getCategoryName = (catId: MenuCategoryId) => {
    const cat = MENU_CATEGORIES.find((c) => c.id === catId);
    return cat ? (lang === "id" ? cat.labelId : cat.labelEn) : catId;
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight mb-3">
              {t.title}
            </h2>
            <p className="text-charcoal/80 text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <a
            href={BUSINESS_INFO.gofoodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-espresso/25 bg-cream/70 px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
          >
            <span>{t.orderGofood}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Transparency Notice */}
        <div className="mb-8 rounded-xl bg-cream/80 border border-espresso/15 p-4 flex items-start gap-3 text-xs sm:text-sm text-charcoal/85">
          <Info className="w-4 h-4 text-olive shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{t.priceNotice}</p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="space-y-4 mb-10">
          <div className="relative max-w-md">
            <Search
              className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full rounded-full bg-cream/60 border border-espresso/20 pl-10 pr-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/50 focus:outline-none focus:ring-2 focus:ring-olive focus:border-transparent"
            />
          </div>

          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === "all"
                  ? "bg-espresso text-ivory"
                  : "bg-cream/80 text-charcoal/80 hover:bg-cream hover:text-espresso"
              }`}
            >
              {t.allCategories} ({MENU_ITEMS.length})
            </button>

            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-espresso text-ivory"
                      : "bg-cream/80 text-charcoal/80 hover:bg-cream hover:text-espresso"
                  }`}
                >
                  {lang === "id" ? cat.labelId : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-cream/50 border border-espresso/10 py-14 px-6 text-center">
            <p className="text-charcoal/70 text-sm">{t.emptyState}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-cream/45 border border-espresso/10 p-5 flex flex-col justify-between hover:border-espresso/25 hover:bg-cream/70 transition-colors"
              >
                <div>
                  {/* Authentic Dish Photo OR Transparent Owner-Upload Frame */}
                  {item.image ? (
                    <div className="mb-4 rounded-xl overflow-hidden bg-cream h-44">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="mb-4 rounded-xl bg-ivory/80 border border-dashed border-espresso/15 px-3 py-2.5 flex items-center justify-between text-[11px] text-charcoal/55">
                      <span className="inline-flex items-center gap-1.5">
                        <Utensils className="w-3 h-3 text-olive/70" aria-hidden="true" />
                        <span>{t.photoPlaceholderLabel}</span>
                      </span>
                      <span className="uppercase tracking-wider text-[10px] text-olive font-semibold">
                        {getCategoryName(item.category)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-serif text-xl font-semibold text-espresso leading-snug">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-sm font-semibold text-espresso bg-ivory px-2.5 py-1 rounded-lg border border-espresso/10">
                      {item.priceIdr !== null
                        ? formatIdr(item.priceIdr)
                        : sigT.askInStore}
                    </span>
                  </div>

                  <p className="text-sm text-charcoal/80 leading-relaxed mb-4">
                    {lang === "id" ? item.descriptionId : item.descriptionEn}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-espresso/10">
                  {item.isSignature && (
                    <span className="text-[10px] uppercase tracking-wider font-semibold bg-espresso text-ivory px-2.5 py-0.5 rounded-full">
                      Signature
                    </span>
                  )}
                  {item.isTopPick && (
                    <span className="text-[10px] uppercase tracking-wider font-semibold bg-olive/15 text-olive px-2.5 py-0.5 rounded-full">
                      Top Pick
                    </span>
                  )}
                  {item.dietary?.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] uppercase tracking-wider font-medium border border-espresso/20 text-charcoal/75 px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
