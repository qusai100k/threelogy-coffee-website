export interface InstagramPostItem {
  id: string;
  titleId: string;
  titleEn: string;
  caption: string;
  publishedDate: string; // ISO YYYY-MM-DD
  displayDate: string;
  tag: string;
  branch: string;
  postUrl: string;
  thumbnail?: string;
}

/**
 * Manually curated collection of verified public @threelogycoffee Instagram updates.
 * Easy to add new posts without touching UI components.
 * Note: No live Instagram API is claimed; entries are maintained manually from public posts.
 */
export const INSTAGRAM_POSTS: InstagramPostItem[] = [
  {
    id: "ig-christmas-2024",
    titleId: "Menu Set Makan Malam Natal",
    titleEn: "Festive Christmas Dinner Set Menu",
    caption:
      "Ready for a Christmas dinner that will sleigh your senses? Our exclusive set menu is a festive journey for your tastebuds, overflowing with delicious treats and heartwarming moments.",
    publishedDate: "2024-12-18",
    displayDate: "18 Dec 2024",
    tag: "Seasonal",
    branch: "Threelogy Coffee Surabaya",
    postUrl: "https://www.instagram.com/threelogycoffee/",
    thumbnail: "/images/interior/threelogy-main-dining.jpg",
  },
  {
    id: "ig-avocado-coffee-2024",
    titleId: "Avocado Coffee (Avocado Creme Latte)",
    titleEn: "Avocado Coffee Highlight",
    caption:
      "Imagine the smooth richness of avocado, swirling into the bold depths of freshly brewed coffee, pure bliss in every sip.",
    publishedDate: "2024-12-11",
    displayDate: "11 Dec 2024",
    tag: "Beverage",
    branch: "Mojopahit 46 & Graha Natura",
    postUrl: "https://www.instagram.com/threelogycoffee/",
  },
  {
    id: "ig-caramelized-coffee-2024",
    titleId: "Kopi dengan Lapisan Gula Karamel Renyah",
    titleEn: "Caramelized Sugar Crust Coffee",
    caption:
      "This decadent dessert features a smooth coffee topped with a crisp caramelized sugar crust.",
    publishedDate: "2024-11-08",
    displayDate: "8 Nov 2024",
    tag: "Dessert & Coffee",
    branch: "Mojopahit 46",
    postUrl: "https://www.instagram.com/threelogycoffee/",
  },
  {
    id: "ig-indonesian-lunch-2024",
    titleId: "Rangkaian Menu Makan Siang Nusantara",
    titleEn: "Indonesian Lunch Menu Lineup",
    caption:
      "Lunch break? Yes, please! Try our new lineup of Indonesian menu for your lunch today!",
    publishedDate: "2024-06-18",
    displayDate: "18 Jun 2024",
    tag: "Food Launch",
    branch: "Threelogy Coffee Surabaya",
    postUrl: "https://www.instagram.com/threelogycoffee/",
  },
  {
    id: "ig-oatside-option",
    titleId: "Opsi Susu Nabati Oatside",
    titleEn: "Oatside Plant-Based Milk Option",
    caption:
      "That includes everyone who's lactose intolerant! Grab your coffee at our place and bring it to another level with oatside! #threelogycoffee",
    publishedDate: "2024-05-01",
    displayDate: "2024",
    tag: "Coffee Craft",
    branch: "Mojopahit 46 & Graha Natura",
    postUrl: "https://www.instagram.com/threelogycoffee/",
    thumbnail: "/images/exterior/garden-courtyard.jpg",
  },
];
