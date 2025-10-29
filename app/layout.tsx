import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "H&H Fragrances | Luxury Perfume Boutique",
  description:
    "Discover luxurious fragrances crafted with the finest ingredients. Experience H&H Fragrances through curated collections, stories, and scents tailored for you."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const googlePlacesKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY;

  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body>
        {children}
        {googlePlacesKey ? (
          <Script
            src={`https://maps.googleapis.com/maps/api/js?key=${googlePlacesKey}&libraries=places`}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
