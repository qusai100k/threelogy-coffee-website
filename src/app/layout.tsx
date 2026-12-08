import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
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
  title: "Threelogy Coffee - Mojopahit | Specialty Coffee & All-Day Brunch Surabaya",
  description:
    "Threelogy Coffee - Mojopahit di Jl. Mojopahit No. 46, Tegalsari, Surabaya. Nikmati kopi spesialis, sarapan & brunch, pasta, burger, dan suasana minimalis indoor & taman outdoor setiap hari pukul 07.00–22.00 WIB.",
  keywords: [
    "Threelogy Coffee",
    "Threelogy Coffee Mojopahit",
    "Cafe Surabaya Pusat",
    "Coffee Shop Tegalsari Surabaya",
    "Brunch Surabaya",
    "Specialty Coffee Surabaya",
  ],
  openGraph: {
    title: "Threelogy Coffee - Mojopahit | Surabaya",
    description:
      "Kopi pilihan, hidangan hangat, dan ruang minimalis di Jl. Mojopahit No. 46, Surabaya. Buka setiap hari 07:00–22:00 WIB.",
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-ivory text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
