"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ExternalLink,
  Info,
  Plus,
  Minus,
  ShoppingBag,
  X,
  MessageCircle,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
  formatIdr,
} from "@/data/menu";
import { Language, TRANSLATIONS } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";
import { SPRING_PILL } from "@/lib/motion";
import { ScrollReveal } from "./ScrollReveal";

interface MenuSectionProps {
  lang: Language;
}

interface OrderEntry {
  item: MenuItem;
  qty: number;
}

export function MenuSection({ lang }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [orderMap, setOrderMap] = useState<Record<string, OrderEntry>>({});
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);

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

  // Group items by category (Sunday in Brooklyn editorial print-menu style)
  const groupedSections = useMemo(() => {
    const categoriesToRender =
      activeCategory === "all"
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return categoriesToRender
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems]);

  const orderList = Object.values(orderMap);
  const totalCount = orderList.reduce((acc, e) => acc + e.qty, 0);
  const estimatedTotal = orderList.reduce(
    (acc, e) => acc + (e.item.priceIdr ?? 0) * e.qty,
    0
  );

  const updateQty = (item: MenuItem, delta: number) => {
    setOrderMap((prev) => {
      const current = prev[item.id]?.qty ?? 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      }
      return { ...prev, [item.id]: { item, qty: next } };
    });
  };

  const getCategoryName = (catId: MenuCategoryId) => {
    const cat = MENU_CATEGORIES.find((c) => c.id === catId);
    return cat ? (lang === "id" ? cat.labelId : cat.labelEn) : catId;
  };

  const isCoffeeCategory = (catId: MenuCategoryId) =>
    catId === "hot-coffee" || catId === "iced-coffee";

  const handleSendWhatsAppOrder = () => {
    const lines = orderList.map(
      (e) =>
        `• ${e.qty}x ${e.item.name}${
          e.item.priceIdr !== null ? ` (${formatIdr(e.item.priceIdr * e.qty)})` : ""
        }`
    );
    const header =
      lang === "id"
        ? "Halo Threelogy Coffee Mojopahit, saya ingin menanyakan ketersediaan / memesan menu berikut:"
        : "Hello Threelogy Coffee Mojopahit, I would like to inquire about / order the following items:";
    const footer =
      lang === "id"
        ? `Estimasi total referensi: ${formatIdr(estimatedTotal)}\nTerima kasih!`
        : `Estimated reference total: ${formatIdr(estimatedTotal)}\nThank you!`;

    const text = `${header}\n\n${lines.join("\n")}\n\n${footer}`;
    window.open(
      `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="menu" className="pt-24 pb-32 sm:py-28 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Menu Header */}
        <ScrollReveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-espresso/15 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-espresso leading-tight mb-3">
              {t.title}
            </h2>
            <p className="text-charcoal/80 text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            {totalCount > 0 && (
              <button
                type="button"
                onClick={() => setOrderDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-5 py-2.5 text-xs font-semibold shadow-sm hover:bg-charcoal transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {lang === "id" ? "Pilihan Anda" : "Your Selection"} ({totalCount})
                </span>
              </button>
            )}

            <a
              href={BUSINESS_INFO.gofoodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-espresso/25 bg-cream/70 px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
            >
              <span>{t.orderGofood}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        </ScrollReveal>

        {/* Search & Category Tabs */}
        <div className="space-y-4 mb-8">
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
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === "all"
                  ? "text-ivory"
                  : "bg-cream/80 text-charcoal/80 hover:bg-cream hover:text-espresso"
              }`}
            >
              {activeCategory === "all" && (
                <motion.span
                  layoutId="menu-active-tab"
                  transition={SPRING_PILL}
                  className="absolute inset-0 rounded-full bg-espresso -z-10"
                />
              )}
              <span className="relative z-10">
                {t.allCategories} ({MENU_ITEMS.length})
              </span>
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
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-ivory"
                      : "bg-cream/80 text-charcoal/80 hover:bg-cream hover:text-espresso"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-active-tab"
                      transition={SPRING_PILL}
                      className="absolute inset-0 rounded-full bg-espresso -z-10"
                    />
                  )}
                  <span className="relative z-10">
                    {lang === "id" ? cat.labelId : cat.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparency Notice */}
        <div className="mb-10 rounded-xl bg-cream/70 border border-espresso/15 p-4 flex items-start gap-3 text-xs sm:text-sm text-charcoal/85">
          <Info className="w-4 h-4 text-olive shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{t.priceNotice}</p>
        </div>

        {/* Sunday in Brooklyn-Inspired Sectioned Editorial Menu */}
        {groupedSections.length === 0 ? (
          <div className="rounded-2xl bg-cream/50 border border-espresso/10 py-14 px-6 text-center">
            <p className="text-charcoal/70 text-sm">{t.emptyState}</p>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedSections.map(({ category, items }) => (
              <div key={category.id} className="space-y-5">
                <ScrollReveal yOffset={12}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-espresso/20">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso uppercase tracking-wide">
                      {lang === "id" ? category.labelId : category.labelEn}
                    </h3>
                    {isCoffeeCategory(category.id) && (
                      <span className="text-xs font-medium text-olive">
                        {lang === "id"
                          ? "[ Tersedia pilihan susu nabati Oatside di kafe ]"
                          : "[ Oatside plant-based milk option available in-store ]"}
                      </span>
                    )}
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                  {items.map((item, idx) => {
                    const qty = orderMap[item.id]?.qty ?? 0;
                    return (
                      <ScrollReveal
                        key={item.id}
                        delay={Math.min((idx % 4) * 0.04, 0.12)}
                        yOffset={12}
                        className="h-full"
                      >
                      <article
                        className={`group flex flex-col justify-between pb-5 border-b border-espresso/10 ${
                          item.isSignature
                            ? "bg-cream/45 rounded-xl p-4 border border-espresso/15"
                            : ""
                        }`}
                      >
                        <div>
                          {item.image && (
                            <div className="mb-3 rounded-lg overflow-hidden bg-cream h-40">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedDish(item)}
                            className="text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded"
                          >
                            <div className="flex items-baseline justify-between gap-3 mb-1.5">
                              <h4 className="font-serif text-xl font-semibold text-espresso group-hover:text-olive transition-colors">
                                {item.name}
                              </h4>
                              <span className="shrink-0 text-sm font-semibold text-espresso tabular-nums">
                                {item.priceIdr !== null
                                  ? formatIdr(item.priceIdr)
                                  : sigT.askInStore}
                              </span>
                            </div>

                            <p className="text-sm text-charcoal/80 leading-relaxed mb-3">
                              {lang === "id" ? item.descriptionId : item.descriptionEn}
                            </p>
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap items-center gap-1.5">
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

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => updateQty(item, 1)}
                              aria-label={`Add ${item.name} to selection`}
                              className="inline-flex items-center gap-1 rounded-full bg-cream/80 border border-espresso/20 px-3 py-1 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                            >
                              <Plus className="w-3 h-3" aria-hidden="true" />
                              <span>{lang === "id" ? "Pilih" : "Add"}</span>
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-2 py-1 text-xs font-semibold">
                              <button
                                type="button"
                                onClick={() => updateQty(item, -1)}
                                aria-label={`Decrease ${item.name}`}
                                className="w-5 h-5 rounded-full hover:bg-ivory/20 flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="min-w-[14px] text-center">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item, 1)}
                                aria-label={`Increase ${item.name}`}
                                className="w-5 h-5 rounded-full hover:bg-ivory/20 flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dish Detail Modal */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-espresso/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-2xl bg-ivory border border-espresso/15 p-6 sm:p-7 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                aria-label="Close dish details"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream text-espresso flex items-center justify-center hover:bg-espresso hover:text-ivory transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-[11px] uppercase tracking-[0.2em] text-olive font-semibold mb-2">
                {getCategoryName(selectedDish.category)}
              </p>
              <h3 className="font-serif text-3xl font-semibold text-espresso mb-2 pr-8">
                {selectedDish.name}
              </h3>
              <p className="text-base font-semibold text-espresso mb-4">
                {selectedDish.priceIdr !== null
                  ? formatIdr(selectedDish.priceIdr)
                  : sigT.askInStore}
              </p>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed mb-6">
                {lang === "id"
                  ? selectedDish.descriptionId
                  : selectedDish.descriptionEn}
              </p>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-espresso/10">
                <button
                  type="button"
                  onClick={() => {
                    updateQty(selectedDish, 1);
                    setSelectedDish(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-charcoal transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>
                    {lang === "id" ? "Tambah ke Pilihan" : "Add to Selection"}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Selection Drawer */}
      <AnimatePresence>
        {orderDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-espresso/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setOrderDrawerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-ivory border border-espresso/15 p-6 shadow-2xl max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-espresso/10">
                <h3 className="font-serif text-2xl font-semibold text-espresso">
                  {lang === "id" ? "Pilihan Menu Anda" : "Your Menu Selection"}
                </h3>
                <button
                  type="button"
                  onClick={() => setOrderDrawerOpen(false)}
                  aria-label="Close selection"
                  className="w-8 h-8 rounded-full bg-cream text-espresso flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {orderList.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-cream/60 p-3 border border-espresso/10"
                  >
                    <div>
                      <p className="font-serif text-base font-semibold text-espresso">
                        {item.name}
                      </p>
                      <p className="text-xs text-charcoal/70">
                        {item.priceIdr !== null
                          ? formatIdr(item.priceIdr * qty)
                          : sigT.askInStore}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-ivory border border-espresso/15 px-2.5 py-1 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => updateQty(item, -1)}
                        className="w-5 h-5 flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item, 1)}
                        className="w-5 h-5 flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-espresso/15 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">
                    {lang === "id" ? "Estimasi Total (Referensi)" : "Estimated Total (Reference)"}
                  </span>
                  <span className="font-semibold text-espresso text-base">
                    {formatIdr(estimatedTotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleSendWhatsAppOrder}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-espresso text-ivory py-3.5 text-sm font-semibold hover:bg-charcoal transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {lang === "id"
                      ? "Kirim Pilihan via WhatsApp"
                      : "Send Selection via WhatsApp"}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
