export type Language = "id" | "en";

export const TRANSLATIONS = {
  id: {
    nav: {
      story: "Tentang Kami",
      signature: "Andalan",
      menu: "Menu",
      gallery: "Galeri",
      reviews: "Ulasan",
      location: "Lokasi",
      contact: "Reservasi",
    },
    bottomNav: {
      home: "Beranda",
      menu: "Menu",
      gallery: "Galeri",
      visit: "Kunjungi",
      exploreMenu: "Jelajahi Menu",
    },
    hero: {
      eyebrow: "Jl. Mojopahit No. 46 · Tegalsari, Surabaya",
      headline: "Good Coffee. Great Food. Better Moments.",
      subheadline:
        "Micro roastery & kedai kopi spesialis di Surabaya Pusat—tempat kopi yang disangrai dan dikalibrasi setiap hari bertemu hidangan hangat.",
      ctaMenu: "Jelajahi Menu",
      ctaDirections: "Petunjuk Arah",
      ctaReserve: "Reservasi / Kontak",
      hoursBadge: "Sen–Jum 07:00–21:00 · Sab–Min 07:00–22:00 WIB",
    },
    story: {
      eyebrow: "Tentang Kami · Micro Roastery",
      title: "Disangrai & Dikalibrasi Setiap Hari di Jantung Surabaya",
      p1: "Berdiri sejak 2017 di kawasan Tegalsari, Threelogy Coffee Roaster's (Mojopahit 46) dikenal sebagai micro roastery sekaligus destinasi brunch favorit di Surabaya Pusat.",
      p2: "Dengan filosofi \"We roast and calibrate everyday serving your daily dose of caffeine\", setiap seduhan diracik dari biji kopi yang dikalibrasi rutin—lengkap dengan pilihan susu nabati Oatside bagi pencinta kopi bebas laktosa.",
      p3: "Mengusung interior Skandinavia minimalis bernuansa putih hangat dan taman outdoor yang teduh, ruang kami nyaman untuk kopi pagi sejak pukul tujuh, bersantap siang, hingga bekerja santai.",
      highlights: [
        { label: "Identitas", value: "Micro Roastery" },
        { label: "Area Duduk", value: "Indoor & Taman Outdoor" },
        { label: "Cabang Mojopahit", value: "Sejak 2017" },
      ],
      instagramCta: "Ikuti @threelogycoffee untuk Menu Musiman",
    },
    signature: {
      eyebrow: "Koleksi Andalan",
      title: "Pilihan Favorit Tamu Kami",
      subtitle:
        "Hidangan dan racikan minuman yang paling sering direkomendasikan oleh pelanggan di Threelogy Coffee Mojopahit.",
      askInStore: "Konfirmasi Harga di Kafe",
      viewFullMenu: "Lihat Semua di Menu Digital",
    },
    menu: {
      eyebrow: "Menu Digital",
      title: "Sajian Kopi, Brunch & Hidangan Utama",
      subtitle:
        "Telusuri pilihan lengkap mulai dari sarapan pagi, pasta, burger, hingga kopi khas micro roastery dan minuman segar. Tersedia opsi susu nabati Oatside di kafe.",
      searchPlaceholder: "Cari menu (mis. Carbonara, Matcha, Burger)...",
      allCategories: "Semua Menu",
      priceNotice:
        "Catatan Transparansi: Harga IDR yang tertera merupakan referensi daftar GoFood Threelogy Coffee Mojopahit dan dapat berbeda dengan harga makan di tempat (dine-in) atau berubah sewaktu-waktu. Item tanpa nominal harga menunggu konfirmasi resmi dari pihak kafe.",
      photoPlaceholderLabel: "Foto Resmi Hidangan · Siap Diunggah Pemilik",
      emptyState: "Tidak ada menu yang cocok dengan pencarian Anda.",
      orderGofood: "Lihat di GoFood",
    },
    gallery: {
      eyebrow: "Galeri Ruang & Suasana",
      title: "Menyusuri Sudut Mojopahit",
      subtitle:
        "Dokumentasi autentik area taman outdoor dan ruang makan minimalis Threelogy Coffee Mojopahit. Lihat pembaruan harian dan menu musiman di @threelogycoffee.",
      ownerSlotTitle: "Slot Foto Resmi Pemilik",
      ownerSlotDesc:
        "Disiapkan khusus untuk foto autentik kafe (tanpa foto stok generik).",
      instagramCta: "Lihat Galeri Resmi di @threelogycoffee",
    },
    reviews: {
      eyebrow: "Ulasan Pelanggan",
      title: "Dipercaya Ribuan Penikmat Kopi Surabaya",
      basedOn: "Berdasarkan",
      reviewsWord: "ulasan terverifikasi",
      viewOnMaps: "Baca Semua di Google Maps",
    },
    location: {
      eyebrow: "Lokasi & Jam Buka",
      title: "Kunjungi Threelogy Coffee Mojopahit",
      addressLabel: "Alamat Lengkap",
      hoursLabel: "Jam Operasional (Bio Instagram Resmi)",
      phoneLabel: "Telepon / WhatsApp",
      directionsCta: "Buka di Google Maps",
      parkingNote:
        "Cabang pusat di Jl. Mojopahit No. 46, Tegalsari (kami juga hadir di Graha Natura, Surabaya Barat). Disarankan datang lebih awal pada jam brunch akhir pekan.",
    },
    contact: {
      eyebrow: "Kontak & Reservasi",
      title: "Rencanakan Kunjungan Anda",
      subtitle:
        "Karena reservasi meja dikonfirmasi langsung oleh tim kami, formulir ini akan menyiapkan pesan WhatsApp resmi ke Threelogy Coffee Mojopahit.",
      formTitle: "Formulir Permintaan Reservasi via WhatsApp",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Masukkan nama Anda",
      dateLabel: "Tanggal Kunjungan",
      timeLabel: "Perkiraan Jam",
      guestsLabel: "Jumlah Tamu",
      seatingLabel: "Preferensi Area",
      seatingOptions: {
        any: "Bebas (Indoor / Outdoor)",
        indoor: "Indoor (AC / Non-Smoking)",
        outdoor: "Taman Outdoor",
      },
      notesLabel: "Catatan Tambahan (Opsional)",
      notesPlaceholder: "Mis. butuh stop kontak, kursi bayi, atau acara kecil...",
      submitBtn: "Kirim Permintaan via WhatsApp",
      whatsappDirect: "Chat WhatsApp Langsung",
      callDirect: "Hubungi Telepon",
      instagramDirect: "Ikuti @threelogycoffee",
      disclaimer:
        "Pengiriman formulir akan membuka WhatsApp dengan detail pesanan Anda. Ketersediaan meja akan dikonfirmasi langsung oleh staf kami.",
    },
    footer: {
      tagline:
        "Micro roastery & kedai kopi spesialis di Jl. Mojopahit No. 46, Surabaya.",
      quickLinks: "Navigasi",
      visitUs: "Kunjungi Kami",
      attributionNote:
        "Website konsep & implementasi untuk Threelogy Coffee - Mojopahit. Data bisnis, jam buka, dan ulasan bersumber dari Instagram resmi @threelogycoffee serta catatan publik terverifikasi.",
    },
  },
  en: {
    nav: {
      story: "Our Story",
      signature: "Signature",
      menu: "Menu",
      gallery: "Gallery",
      reviews: "Reviews",
      location: "Location",
      contact: "Reservations",
    },
    bottomNav: {
      home: "Home",
      menu: "Menu",
      gallery: "Gallery",
      visit: "Visit",
      exploreMenu: "Explore Menu",
    },
    hero: {
      eyebrow: "Jl. Mojopahit No. 46 · Tegalsari, Surabaya",
      headline: "Good Coffee. Great Food. Better Moments.",
      subheadline:
        "A micro roastery & coffeeshop in central Surabaya—where coffee roasted and calibrated daily meets comforting all-day dining.",
      ctaMenu: "Explore Menu",
      ctaDirections: "Get Directions",
      ctaReserve: "Reservation / Contact",
      hoursBadge: "Weekdays 07:00–21:00 · Weekends 07:00–22:00 WIB",
    },
    story: {
      eyebrow: "Our Story · Micro Roastery",
      title: "Roasted & Calibrated Daily in Central Surabaya",
      p1: "Established in 2017 in Tegalsari, Threelogy Coffee Roaster's (Mojopahit 46) is a micro roastery and specialty coffeeshop in central Surabaya.",
      p2: "Guided by the motto \"We roast and calibrate everyday serving your daily dose of caffeine\", our baristas calibrate house roasts daily—including Oatside plant-based milk options for lactose-free coffee.",
      p3: "With a bright Scandinavian-minimalist interior and shaded garden courtyard, our space welcomes guests from 7 AM for morning coffee, relaxed brunch, or focused remote work.",
      highlights: [
        { label: "Identity", value: "Micro Roastery" },
        { label: "Seating", value: "Indoor AC & Garden Courtyard" },
        { label: "Mojopahit 46", value: "Est. 2017" },
      ],
      instagramCta: "Follow @threelogycoffee for Seasonal Updates",
    },
    signature: {
      eyebrow: "Signature Collection",
      title: "Guest Favorites at Mojopahit",
      subtitle:
        "A curated highlight of the dishes and signature beverages most loved by our regulars.",
      askInStore: "Confirm Price In-Store",
      viewFullMenu: "Explore Full Digital Menu",
    },
    menu: {
      eyebrow: "Digital Menu",
      title: "Specialty Coffee, Brunch & All-Day Dining",
      subtitle:
        "Browse our complete selection from morning breakfast plates, pasta, and burgers to micro-roastery coffee and cold-pressed refreshments. Oatside milk option available in-store.",
      searchPlaceholder: "Search menu (e.g. Carbonara, Matcha, Burger)...",
      allCategories: "All Items",
      priceNotice:
        "Pricing Transparency: IDR prices shown are verified GoFood reference prices for Threelogy Coffee Mojopahit and may differ from dine-in menu pricing. Items without a listed price await official in-store confirmation.",
      photoPlaceholderLabel: "Official Dish Photo · Owner Upload Slot",
      emptyState: "No menu items match your search.",
      orderGofood: "View on GoFood",
    },
    gallery: {
      eyebrow: "Space & Atmosphere",
      title: "Inside Mojopahit",
      subtitle:
        "Authentic photography of Threelogy Coffee Mojopahit's garden courtyard and bright minimalist interior. Follow @threelogycoffee for daily roasts and seasonal menus.",
      ownerSlotTitle: "Owner Photo Slot",
      ownerSlotDesc:
        "Reserved for verified in-house photography (no generic stock photos).",
      instagramCta: "Explore Official Feed on @threelogycoffee",
    },
    reviews: {
      eyebrow: "Customer Reviews",
      title: "Loved by Surabaya's Coffee Community",
      basedOn: "Based on",
      reviewsWord: "verified reviews",
      viewOnMaps: "Read All on Google Maps",
    },
    location: {
      eyebrow: "Location & Hours",
      title: "Visit Threelogy Coffee Mojopahit",
      addressLabel: "Address",
      hoursLabel: "Opening Hours (Official Instagram Bio)",
      phoneLabel: "Phone / WhatsApp",
      directionsCta: "Get Directions on Google Maps",
      parkingNote:
        "Flagship central Surabaya branch at Jl. Mojopahit No. 46 (also in Graha Natura, West Surabaya). Arriving early is recommended for weekend brunch.",
    },
    contact: {
      eyebrow: "Contact & Reservations",
      title: "Plan Your Visit",
      subtitle:
        "Table inquiries are confirmed directly by our café team. Submit this form to compose a pre-filled WhatsApp message to Threelogy Coffee Mojopahit.",
      formTitle: "WhatsApp Reservation Inquiry",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your name",
      dateLabel: "Preferred Date",
      timeLabel: "Preferred Time",
      guestsLabel: "Number of Guests",
      seatingLabel: "Seating Preference",
      seatingOptions: {
        any: "No Preference (Indoor / Outdoor)",
        indoor: "Indoor (AC / Non-Smoking)",
        outdoor: "Garden Courtyard (Outdoor)",
      },
      notesLabel: "Additional Notes (Optional)",
      notesPlaceholder: "E.g. power outlet request, baby chair, or group table...",
      submitBtn: "Send Inquiry via WhatsApp",
      whatsappDirect: "Chat on WhatsApp",
      callDirect: "Call Café",
      instagramDirect: "Follow @threelogycoffee",
      disclaimer:
        "Submitting opens WhatsApp with your inquiry details. Table availability will be confirmed directly by our staff.",
    },
    footer: {
      tagline:
        "Micro roastery & specialty coffeeshop at Jl. Mojopahit No. 46, Surabaya.",
      quickLinks: "Navigation",
      visitUs: "Visit Us",
      attributionNote:
        "Official website concept & build for Threelogy Coffee - Mojopahit. Business details, hours, and reviews are grounded in @threelogycoffee and verified public listings.",
    },
  },
} as const;
