import type { Metadata } from "next";
import { Amiri, Jost, Reem_Kufi } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  subsets: ["latin", "arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const kufi = Reem_Kufi({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kufi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alobediah.example.com"),
  title: {
    default: "Al Obediah Restaurant — Arabian Mandi, Shawarma & Grill House",
    template: "%s · Al Obediah Restaurant",
  },
  description:
    "Authentic Arabian mandi, shawarma, biryani and kunafa on Mosque Road, Fraser Town, Bengaluru. Handcrafted spice, slow-cooked recipes, warm hospitality.",
  openGraph: {
    title: "Al Obediah Restaurant",
    description:
      "Arabian Mandi, Shawarma & Grill House — Fraser Town, Bengaluru.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${amiri.variable} ${jost.variable} ${kufi.variable}`}
    >
      <body className="font-sans bg-charcoal text-cream antialiased selection:bg-gold selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
