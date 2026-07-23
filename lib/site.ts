export const site = {
  name: "Al Obediah Restaurant",
  arabic: "العبيديه مطعم",
  tagline: "Arabian Mandi, Shawarma & Grill House",
  address: "Mosque Rd, Fraser Town, Bengaluru, Karnataka 560005",
  phoneDisplay: "097314 60912",
  phoneTel: "+919731460912",
  whatsapp: "https://wa.me/919731460912",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Al Obediah Restaurant, Mosque Rd, Fraser Town, Bengaluru, Karnataka 560005"
    ),
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Al Obediah Restaurant, Mosque Rd, Fraser Town, Bengaluru, Karnataka 560005"
    ) +
    "&output=embed",
  // TODO: Confirm exact opening hours with the client before launch.
  hours: "11:00 AM – 11:30 PM · Open Daily",
  social: {
    instagram: "#",
    facebook: "#",
    zomato: "#",
    swiggy: "#",
  },
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
