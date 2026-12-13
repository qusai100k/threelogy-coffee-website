"use client";

import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from "react";

export type BlockId =
  | "home"
  | "story"
  | "signature"
  | "menu"
  | "space"
  | "gallery"
  | "location"
  | "footer";

export const BLOCK_ORDER: BlockId[] = [
  "home",
  "story",
  "signature",
  "menu",
  "space",
  "gallery",
  "location",
  "footer",
];

const HASH_TO_BLOCK: Record<string, BlockId> = {
  home: "home",
  story: "story",
  signature: "signature",
  menu: "menu",
  space: "space",
  gallery: "gallery",
  reviews: "gallery",
  "whats-happening": "gallery",
  location: "location",
  contact: "location",
  footer: "footer",
};

interface DeckContextValue {
  containerRef: React.RefObject<HTMLDivElement>;
  activeBlock: BlockId;
  activeIndex: number;
  goToBlock: (id: BlockId) => void;
  nextBlock: () => void;
  prevBlock: () => void;
}

const DeckContext = createContext<DeckContextValue | null>(null);

export function DeckProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goToBlock = useCallback((id: BlockId) => {
    const container = containerRef.current;
    const index = BLOCK_ORDER.indexOf(id);
    if (!container || index === -1) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetLeft = index * container.clientWidth;
    container.scrollTo({
      left: targetLeft,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveIndex(index);
  }, []);

  const nextBlock = useCallback(() => {
    const nextIdx = Math.min(activeIndex + 1, BLOCK_ORDER.length - 1);
    goToBlock(BLOCK_ORDER[nextIdx]);
  }, [activeIndex, goToBlock]);

  const prevBlock = useCallback(() => {
    const prevIdx = Math.max(activeIndex - 1, 0);
    goToBlock(BLOCK_ORDER[prevIdx]);
  }, [activeIndex, goToBlock]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const syncFromScroll = () => {
      const width = container.clientWidth || 1;
      const idx = Math.round(container.scrollLeft / width);
      const clamped = Math.max(0, Math.min(idx, BLOCK_ORDER.length - 1));
      setActiveIndex(clamped);
    };

    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      const targetBlock = HASH_TO_BLOCK[rawHash];
      if (!targetBlock) {
        syncFromScroll();
        return;
      }
      const index = BLOCK_ORDER.indexOf(targetBlock);
      if (index !== -1) {
        container.scrollTo({ left: index * container.clientWidth, behavior: "auto" });
        setActiveIndex(index);
      }
    };

    syncFromHash();

    container.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll, { passive: true });
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      container.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (target?.closest("[data-inner-carousel]")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextBlock();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevBlock();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextBlock, prevBlock]);

  return (
    <DeckContext.Provider
      value={{
        containerRef,
        activeBlock: BLOCK_ORDER[activeIndex],
        activeIndex,
        goToBlock,
        nextBlock,
        prevBlock,
      }}
    >
      {children}
    </DeckContext.Provider>
  );
}

export function useDeck() {
  const ctx = useContext(DeckContext);
  if (!ctx) {
    throw new Error("useDeck must be used within a DeckProvider");
  }
  return ctx;
}
