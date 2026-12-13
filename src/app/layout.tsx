import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_INFO } from "@/data/business";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://threelogy-coffee-website.vercel.app"),
  title: "Threelogy Coffee - Mojopahit | Micro Roastery & All-Day Brunch Surabaya",
  description:
    "Threelogy Coffee - Mojopahit di Jl. Mojopahit No. 46, Tegalsari, Surabaya. Micro roastery & kedai kopi spesialis, sarapan & brunch, pasta, dan burger. Buka Sen–Jum 07:00–21:00 WIB & Sab–Min 07:00–22:00 WIB.",
  keywords: [
    "Threelogy Coffee",
    "Threelogy Coffee Mojopahit",
    "Threelogy Coffee Roasters",
    "Cafe Surabaya Pusat",
    "Coffee Shop Tegalsari Surabaya",
    "Brunch Surabaya",
    "Micro Roastery Surabaya",
  ],
  openGraph: {
    title: "Threelogy Coffee - Mojopahit | Surabaya",
    description:
      "Micro roastery & coffeeshop di Jl. Mojopahit No. 46, Surabaya. Sen–Jum 07:00–21:00 WIB · Sab–Min 07:00–22:00 WIB.",
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    images: [
      {
        url: "/images/hero/threelogy-garden-courtyard.jpg",
        width: 1200,
        height: 798,
        alt: "Threelogy Coffee - Mojopahit Garden Courtyard",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: BUSINESS_INFO.officialName,
    url: "https://threelogy-coffee-website.vercel.app",
    telephone: BUSINESS_INFO.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      postalCode: "60265",
      addressCountry: "ID",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "07:00",
        closes: "22:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating.score,
      reviewCount: BUSINESS_INFO.rating.count,
    },
    sameAs: [BUSINESS_INFO.instagramUrl, BUSINESS_INFO.googleMapsUrl],
    servesCuisine: ["Coffee", "Breakfast", "Brunch", "Pasta", "Burgers", "Indonesian"],
    priceRange: "IDR 44.000 - 101.400",
  };

  return (
    <html lang="id" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
