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
    hero: {
      eyebrow: "Jl. Mojopahit No. 46 · Tegalsari, Surabaya",
      headline: "Good Coffee. Great Food. Better Moments.",
      subheadline:
        "Temukan ruang di mana kopi yang diracik penuh perhatian, hidangan yang menghangatkan, dan momen santai berpadu harmonis.",
      ctaMenu: "Jelajahi Menu",
      ctaDirections: "Petunjuk Arah",
      ctaReserve: "Reservasi / Kontak",
      hoursBadge: "Buka Setiap Hari · 07:00 – 22:00 WIB",
    },
    story: {
      eyebrow: "Tentang Kami",
      title: "Ketenangan Minimalis di Jantung Surabaya",
      p1: "Berdiri sejak 2017 di kawasan Tegalsari, Threelogy Coffee - Mojopahit dikenal sebagai salah satu kedai kopi spesialis dan destinasi brunch favorit di Surabaya Pusat.",
      p2: "Mengusung desain interior Skandinavia minimalis bernuansa putih dan krem hangat yang dipadukan dengan tanaman hijau tropis, ruang kami menghadirkan suasana cerah dan tenang—sering disebut pengunjung memiliki nuansa santai ala Bali di tengah kota.",
      p3: "Baik untuk menikmati kopi pagi sejak pukul tujuh, bersantap siang bersama kerabat di area indoor ber-AC maupun taman outdoor yang teduh, atau bekerja santai dengan koneksi Wi-Fi yang nyaman, setiap sudut dirancang untuk memperlambat waktu sejenak.",
      highlights: [
        { label: "Sejak", value: "2017" },
        { label: "Area Duduk", value: "Indoor & Taman Outdoor" },
        { label: "Jam Operasional", value: "07:00 – 22:00 WIB" },
      ],
    },
    signature: {
      eyebrow: "Koleksi Andalan",
      title: "Pilihan Favorit Tamu Kami",
      subtitle:
        "Hidangan dan racikan minuman yang paling sering direkomendasikan oleh pelanggan di Threelogy Coffee Mojopahit.",
      askInStore: "Konfirmasi Harga di Kafe",
    },
    menu: {
      eyebrow: "Menu Digital",
      title: "Sajian Kopi, Brunch & Hidangan Utama",
      subtitle:
        "Telusuri pilihan lengkap mulai dari sarapan pagi, pasta, burger, hingga kopi khas dan minuman segar.",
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
        "Dokumentasi autentik area taman outdoor dan ruang makan minimalis Threelogy Coffee Mojopahit.",
      ownerSlotTitle: "Slot Foto Resmi Pemilik",
      ownerSlotDesc:
        "Disiapkan khusus untuk foto autentik kafe (tanpa foto stok generik).",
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
      hoursLabel: "Jam Operasional",
      phoneLabel: "Telepon / WhatsApp",
      directionsCta: "Buka di Google Maps",
      parkingNote:
        "Berlokasi strategis di Surabaya Pusat (Jl. Mojopahit, Tegalsari). Disarankan datang lebih awal pada jam brunch akhir pekan.",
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
        "Kedai kopi spesialis & ruang bersantap minimalis di Jl. Mojopahit No. 46, Surabaya.",
      quickLinks: "Navigasi",
      visitUs: "Kunjungi Kami",
      attributionNote:
        "Website resmi konsep & implementasi untuk Threelogy Coffee - Mojopahit. Data menu dan ulasan bersumber dari catatan publik terverifikasi.",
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
    hero: {
      eyebrow: "Jl. Mojopahit No. 46 · Tegalsari, Surabaya",
      headline: "Good Coffee. Great Food. Better Moments.",
      subheadline:
        "Discover a place where thoughtfully prepared coffee, comforting food, and relaxed moments come together.",
      ctaMenu: "Explore Menu",
      ctaDirections: "Get Directions",
      ctaReserve: "Reservation / Contact",
      hoursBadge: "Open Daily · 07:00 – 22:00 WIB",
    },
    story: {
      eyebrow: "Our Story",
      title: "Minimalist Calm in the Heart of Surabaya",
      p1: "Established in 2017 in Tegalsari, Threelogy Coffee - Mojopahit has grown into one of Central Surabaya's favorite specialty coffee and all-day brunch destinations.",
      p2: "Featuring a bright, Scandinavian-minimalist interior in warm white and cream tones paired with lush tropical greenery, our space offers a serene atmosphere often described by guests as having a relaxed Bali vibe.",
      p3: "Whether you arrive at 7 AM for morning espresso, gather with friends in our air-conditioned dining room or shaded garden courtyard, or settle in for remote work, every detail is designed for unhurried moments.",
      highlights: [
        { label: "Established", value: "2017" },
        { label: "Seating", value: "Indoor AC & Garden Courtyard" },
        { label: "Daily Hours", value: "07:00 – 22:00 WIB" },
      ],
    },
    signature: {
      eyebrow: "Signature Collection",
      title: "Guest Favorites at Mojopahit",
      subtitle:
        "A curated highlight of the dishes and signature beverages most loved by our regulars.",
      askInStore: "Confirm Price In-Store",
    },
    menu: {
      eyebrow: "Digital Menu",
      title: "Specialty Coffee, Brunch & All-Day Dining",
      subtitle:
        "Browse our complete selection from morning breakfast plates, pasta, and burgers to signature coffees and cold-pressed refreshments.",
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
        "Authentic photography of Threelogy Coffee Mojopahit's garden courtyard and bright minimalist interior.",
      ownerSlotTitle: "Owner Photo Slot",
      ownerSlotDesc:
        "Reserved for verified in-house photography (no generic stock photos).",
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
      hoursLabel: "Opening Hours",
      phoneLabel: "Phone / WhatsApp",
      directionsCta: "Get Directions on Google Maps",
      parkingNote:
        "Centrally located on Jl. Mojopahit, Tegalsari, Surabaya. Arriving early is recommended for weekend brunch.",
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
        "Specialty coffee & minimalist all-day dining at Jl. Mojopahit No. 46, Surabaya.",
      quickLinks: "Navigation",
      visitUs: "Visit Us",
      attributionNote:
        "Official website concept & build for Threelogy Coffee - Mojopahit. Menu and review figures are grounded in verified public listings.",
    },
  },
} as const;
