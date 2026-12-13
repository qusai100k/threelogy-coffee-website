import React from "react";

interface ParallaxLayerProps {
  children: React.ReactNode;
  zIndex: number;
  sticky?: boolean;
  className?: string;
}

/**
 * Layered editorial section wrapper.
 * Short visual blocks can use `sticky` so the next block progressively glides over them
 * when scrolling down, and naturally reveals them when scrolling back up.
 */
export function ParallaxLayer({
  children,
  zIndex,
  sticky = false,
  className = "",
}: ParallaxLayerProps) {
  return (
    <div
      style={{ zIndex }}
      className={`${
        sticky ? "lg:sticky lg:top-0" : "relative"
      } shadow-[0_-20px_50px_rgba(53,40,32,0.10)] will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
