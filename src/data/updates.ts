export type UpdateType =
  | "new-drink"
  | "seasonal"
  | "new-food"
  | "limited-menu"
  | "promotion"
  | "branch-news";

export interface ThreelogyUpdate {
  id: string;
  titleId: string;
  titleEn: string;
  type: UpdateType;
  descriptionId: string;
  descriptionEn: string;
  image?: string;
  availabilityPeriodId: string;
  availabilityPeriodEn: string;
  validUntil?: string; // ISO YYYY-MM-DD; expired items are automatically hidden from active releases
  status: "active" | "expired";
  ctaLabelId?: string;
  ctaLabelEn?: string;
  ctaUrl?: string;
}

/**
 * Maintainable New Releases, Promotions & Branch Updates.
 * Expired promotions (status === "expired" or validUntil < today) are never displayed as active.
 */
export const UPDATES_ITEMS: ThreelogyUpdate[] = [
  {
    id: "update-oatside-milk",
    titleId: "Opsi Susu Nabati Oatside untuk Menu Kopi",
    titleEn: "Oatside Oat Milk Customization",
    type: "new-drink",
    descriptionId:
      "Tersedia pilihan susu Oatside sebagai alternatif bebas laktosa untuk racikan espresso dan minuman kopi Anda di Threelogy Coffee.",
    descriptionEn:
      "Oatside plant-based oat milk is available as a dairy-free customization for your espresso and signature coffee drinks.",
    image: "/images/exterior/garden-courtyard.jpg",
    availabilityPeriodId: "Tersedia Setiap Hari di Kafe",
    availabilityPeriodEn: "Available Daily In-Store",
    status: "active",
    ctaLabelId: "Tanya Barista via WhatsApp",
    ctaLabelEn: "Ask Barista on WhatsApp",
    ctaUrl: "https://wa.me/6281235070304",
  },
  {
    id: "update-two-branches",
    titleId: "Hadir di Surabaya Pusat & Surabaya Barat",
    titleEn: "Serving Central & West Surabaya",
    type: "branch-news",
    descriptionId:
      "Selain cabang utama di Jl. Mojopahit No. 46 (Tegalsari), Threelogy Coffee Roaster's juga melayani tamu di kawasan Graha Natura, Surabaya Barat.",
    descriptionEn:
      "Alongside our flagship at Jl. Mojopahit No. 46 (Tegalsari), Threelogy Coffee Roaster's also welcomes guests at Graha Natura, West Surabaya.",
    image: "/images/interior/threelogy-main-dining.jpg",
    availabilityPeriodId: "Mojopahit: Sen–Jum 07:00–21:00 · Sab–Min 07:00–22:00",
    availabilityPeriodEn: "Mojopahit: Weekdays 07:00–21:00 · Weekends 07:00–22:00",
    status: "active",
    ctaLabelId: "Lihat @threelogycoffee",
    ctaLabelEn: "View @threelogycoffee",
    ctaUrl: "https://www.instagram.com/threelogycoffee/",
  },
  {
    id: "update-christmas-2024-expired",
    titleId: "Menu Set Makan Malam Natal 2024",
    titleEn: "Christmas Dinner Set Menu 2024",
    type: "limited-menu",
    descriptionId: "Menu set perayaan Natal edisi Desember 2024.",
    descriptionEn: "Limited-time festive Christmas dinner set from December 2024.",
    availabilityPeriodId: "Desember 2024 (Berakhir)",
    availabilityPeriodEn: "December 2024 (Ended)",
    validUntil: "2024-12-26",
    status: "expired",
  },
];

export function getActiveUpdates(referenceDate = new Date()): ThreelogyUpdate[] {
  const todayIso = referenceDate.toISOString().slice(0, 10);
  return UPDATES_ITEMS.filter((item) => {
    if (item.status !== "active") return false;
    if (item.validUntil && item.validUntil < todayIso) return false;
    return true;
  });
}
