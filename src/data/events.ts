export type EventCategory = "events" | "community" | "workshop" | "seasonal";
export type EventStatus = "upcoming" | "ongoing" | "completed" | "archived";

export interface ThreelogyEvent {
  id: string;
  slug: string;
  titleId: string;
  titleEn: string;
  category: EventCategory;
  descriptionId: string;
  descriptionEn: string;
  image?: string;
  startDate: string; // ISO YYYY-MM-DD
  endDate?: string;
  timeLabel?: string;
  location: string;
  status: EventStatus;
  bookingUrl?: string;
  instagramUrl?: string;
  featured?: boolean;
}

/**
 * Maintainable Events data for Threelogy Coffee.
 * - Add upcoming events with status: "upcoming" and a future startDate (YYYY-MM-DD).
 * - Nearest upcoming events are automatically sorted first.
 * - Never fabricate events or dates.
 */
export const EVENTS_ITEMS: ThreelogyEvent[] = [
  {
    id: "christmas-set-menu-2024",
    slug: "christmas-dinner-set-menu-2024",
    titleId: "Menu Set Makan Malam Natal (Musiman 2024)",
    titleEn: "Christmas Dinner Set Menu (Seasonal 2024)",
    category: "seasonal",
    descriptionId:
      "Perayaan akhir tahun dari @threelogycoffee (18 Desember 2024) yang menghadirkan paket set makan malam Natal edisi terbatas.",
    descriptionEn:
      "Festive year-end celebration shared on @threelogycoffee (December 18, 2024), featuring an exclusive limited-time Christmas dinner set menu.",
    image: "/images/interior/threelogy-main-dining.jpg",
    startDate: "2024-12-18",
    location: "Threelogy Coffee Surabaya",
    status: "archived",
    instagramUrl: "https://www.instagram.com/threelogycoffee/",
  },
];

export function getUpcomingEvents(referenceDate = new Date()): ThreelogyEvent[] {
  const todayIso = referenceDate.toISOString().slice(0, 10);
  return EVENTS_ITEMS.filter(
    (item) => item.status === "upcoming" && item.startDate >= todayIso
  ).sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getArchivedEvents(): ThreelogyEvent[] {
  return EVENTS_ITEMS.filter(
    (item) => item.status === "completed" || item.status === "archived"
  ).sort((a, b) => b.startDate.localeCompare(a.startDate));
}
