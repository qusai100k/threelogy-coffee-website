export interface VerifiedReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  source: string;
  quoteEn: string;
  quoteId: string;
}

export const BUSINESS_INFO = {
  officialName: "Threelogy Coffee - Mojopahit",
  brandMark: "threelogy coffee.",
  instagramDisplayName: "THREELOGY COFFEE ROASTER'S",
  roasteryTaglineEn: "Micro roastery & coffeeshop in central Surabaya",
  roasteryTaglineId: "Micro roastery & kedai kopi spesialis di Surabaya Pusat",
  roasteryMotto: "We roast and calibrate everyday serving your daily dose of caffeine",
  establishedYear: "2017",
  address: {
    street: "Jl. Mojopahit No. 46",
    district: "Keputran, Kec. Tegalsari",
    city: "Surabaya, Jawa Timur 60265",
    country: "Indonesia",
    full: "Jl. Mojopahit No. 46, Keputran, Kec. Tegalsari, Surabaya, Jawa Timur 60265, Indonesia",
  },
  phoneDisplay: "+62 812-3507-0304",
  phoneHref: "tel:+6281235070304",
  whatsappNumber: "6281235070304",
  whatsappUrl: "https://wa.me/6281235070304",
  googleMapsUrl: "https://maps.app.goo.gl/ad6aLhAwdRsqqRU79",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Threelogy%20Coffee%20Jl.%20Mojopahit%20No.46%20Surabaya&t=&z=16&ie=UTF8&iwloc=&output=embed",
  instagramHandle: "@threelogycoffee",
  instagramUrl: "https://www.instagram.com/threelogycoffee/",
  gofoodUrl:
    "https://gofood.co.id/en/surabaya/restaurant/threelogy-coffee-mojopahit-f4ab73be-187b-4324-a535-d595eb305606",
  hours: {
    weekdaysLabelId: "Senin – Jumat",
    weekdaysLabelEn: "Mon – Fri (Weekdays)",
    weekdaysTime: "07:00 – 21:00 WIB",
    weekendLabelId: "Sabtu – Minggu",
    weekendLabelEn: "Sat – Sun (Weekend)",
    weekendTime: "07:00 – 22:00 WIB",
    summaryId: "Sen–Jum 07:00–21:00 · Sab–Min 07:00–22:00 WIB",
    summaryEn: "Weekdays 07:00–21:00 · Weekends 07:00–22:00 WIB",
    time: "07:00 – 21:00 / 22:00 WIB",
  },
  rating: {
    score: 4.6,
    count: 1435,
    sourceLabel: "Google Maps & Wanderlog",
    rankingNoteId: "Peringkat #8 dari 50 Kafe Terbaik di Surabaya (Wanderlog)",
    rankingNoteEn: "Ranked #8 on The 50 Best Cafes in Surabaya (Wanderlog)",
  },
} as const;

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: "rev-ali",
    author: "Ali A.",
    rating: 5,
    date: "Jun 2026",
    source: "Google Maps / Wanderlog",
    quoteEn:
      "Very good place for breakfast and lunch. Highly recommend the shakshuka!!",
    quoteId:
      "Tempat yang sangat bagus untuk sarapan dan makan siang. Sangat merekomendasikan shakshuka!!",
  },
  {
    id: "rev-nadya",
    author: "Nadya L.",
    rating: 5,
    date: "Jun 2026",
    source: "Google Maps / Wanderlog",
    quoteEn:
      "It's a cute spot for breakfast/brunch, food and beverage options are excellent. It has a Bali vibe to it.",
    quoteId:
      "Tempat yang manis untuk sarapan/brunch, pilihan makanan dan minumannya luar biasa. Terasa suasana ala Bali.",
  },
  {
    id: "rev-adi",
    author: "Adi F.",
    rating: 5,
    date: "May 2026",
    source: "Google Maps / Wanderlog",
    quoteEn:
      "The OG coffee joint in Surabaya — never underestimate the coffee and the espresso above the cold milk, immaculate and so refreshing.",
    quoteId:
      "Kedai kopi legendaris di Surabaya — kopinya tidak perlu diragukan lagi, espresso di atas susu dinginnya terasa sangat bersih dan menyegarkan.",
  },
  {
    id: "rev-ayub",
    author: "Ayub P.",
    rating: 5,
    date: "Nov 2025",
    source: "Google Maps / Wanderlog",
    quoteEn:
      "Really impressed! It has that cozy indie vibe with high-quality execution. The coffee is great and the food is surprisingly good too.",
    quoteId:
      "Sangat terkesan! Suasana indie yang nyaman dengan eksekusi berkualitas tinggi. Kopinya mantap dan makanannya juga sangat lezat.",
  },
  {
    id: "rev-weda",
    author: "Weda",
    rating: 4,
    date: "May 2022",
    source: "Google Maps / Wanderlog",
    quoteEn:
      "I really love the clean, white, minimalist yet cozy interior. They have a spacious indoor and outdoor area, and the staff is so friendly.",
    quoteId:
      "Suka sekali dengan interior putih minimalis yang bersih namun tetap hangat. Area indoor dan outdoor-nya lega, serta stafnya sangat ramah.",
  },
];
