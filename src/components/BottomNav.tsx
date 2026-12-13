"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  UtensilsCrossed,
  Images,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LucideIcon,
} from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { useDeck, BlockId, BLOCK_ORDER } from "./DeckContext";

interface BottomNavProps {
  lang: Language;
}

type NavTab = "home" | "menu" | "gallery" | "location";

export function BottomNav({ lang }: BottomNavProps) {
  const { activeBlock, activeIndex, goToBlock, nextBlock, prevBlock } = useDeck();
  const t = TRANSLATIONS[lang];

  const getActiveTab = (block: BlockId): NavTab => {
    if (block === "menu") return "menu";
    if (block === "space" || block === "gallery") return "gallery";
    if (block === "location" || block === "footer") return "location";
    return "home";
  };

  const activeTab = getActiveTab(activeBlock);
  const showExplorePill = activeBlock !== "menu";

  const navItems: {
    id: NavTab;
    targetBlock: BlockId;
    href: string;
    label: string;
    icon: LucideIcon;
  }[] = [
    { id: "home", targetBlock: "home", href: "#home", label: t.bottomNav.home, icon: Home },
    { id: "menu", targetBlock: "menu", href: "#menu", label: t.bottomNav.menu, icon: UtensilsCrossed },
    { id: "gallery", targetBlock: "gallery", href: "#gallery", label: t.bottomNav.gallery, icon: Images },
    { id: "location", targetBlock: "location", href: "#location", label: t.bottomNav.visit, icon: MapPin },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-[90] pointer-events-none flex flex-col items-center px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
      {/* Animated EXPLORE MENU CTA pill above the dock */}
      <AnimatePresence>
        {showExplorePill && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2.5 pointer-events-auto"
          >
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                goToBlock("menu");
              }}
              className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase shadow-[0_8px_24px_rgba(53,40,32,0.28)] hover:bg-charcoal transition-colors border border-ivory/15"
            >
              <span>{t.bottomNav.exploreMenu}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS-Inspired Translucent Floating Dock */}
      <div className="pointer-events-auto flex items-center gap-2 w-full max-w-lg justify-center">
        <button
          type="button"
          onClick={prevBlock}
          disabled={activeIndex === 0}
          aria-label="Previous section"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory/85 backdrop-blur-xl border border-espresso/15 shadow-md text-espresso disabled:opacity-30 hover:bg-cream transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <nav
          aria-label="Bottom Navigation"
          className="flex-1 max-w-md rounded-full bg-ivory/85 backdrop-blur-xl border border-espresso/15 shadow-[0_12px_40px_rgba(53,40,32,0.16)] px-2 py-1.5 grid grid-cols-4 gap-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  goToBlock(item.targetBlock);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 px-2 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso ${
                  isActive ? "text-ivory" : "text-charcoal/75 hover:text-espresso"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-espresso shadow-sm -z-10"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" aria-hidden={true} />
                <span className="text-[10px] font-semibold tracking-wide relative z-10">
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={nextBlock}
          disabled={activeIndex === BLOCK_ORDER.length - 1}
          aria-label="Next section"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory/85 backdrop-blur-xl border border-espresso/15 shadow-md text-espresso disabled:opacity-30 hover:bg-cream transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
