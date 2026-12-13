import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-ivory" : "text-espresso";
  const subColor = variant === "light" ? "text-ivory/75" : "text-olive";

  return (
    <span className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span
        className={`font-sans font-bold tracking-[-0.04em] text-xl sm:text-2xl lowercase ${textColor}`}
      >
        threelogy coffee.
      </span>
      <span
        className={`font-sans text-[10px] uppercase tracking-[0.26em] mt-1 ${subColor}`}
      >
        Mojopahit · Surabaya
      </span>
    </span>
  );
}
