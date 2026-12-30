import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollRevealInit from "@/components/ScrollRevealInit";
import { BUSINESS_INFO } from "@/lib/business";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0e7fc0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://patratourtravels.com"),
  title: {
    default: `${BUSINESS_INFO.name} | Taxi Booking, Car Rental & Tour Services in Kendrapara, Odisha`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description:
    "Book reliable AC & Non-AC taxis, SUVs, and 17/20/25-Seater Tempo Travellers with Patra Tour & Travel in Baruna, Rajkanika, Kendrapara, Odisha. Clear per-km pricing and direct WhatsApp booking at 6370962431.",
  keywords: [
    "Patra Tour & Travel",
    "Kendrapara taxi service",
    "Rajkanika car rental",
    "Baruna taxi booking",
    "Odisha outstation cab",
    "Tempo Traveller rental Kendrapara",
    "Swift Dzire rental Odisha",
    "Ertiga Innova Bolero WagonR rental",
    "Bhubaneswar airport pickup Kendrapara",
    "family tour Odisha",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
    title: `${BUSINESS_INFO.name} — Your Journey, Our Responsibility`,
    description:
      "Local trips, airport & railway pickups, outstation journeys, family tours, and group Tempo Traveller rentals from Baruna, Rajkanika, Kendrapara, Odisha.",
    images: [
      {
        url: "/images/hero-highway.jpg",
        width: 1376,
        height: 768,
        alt: "Patra Tour & Travel scenic Odisha highway",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_INFO.name} — Car Rental & Taxi Booking`,
    description:
      "Book Swift Dzire, Ertiga, Innova, Bolero, WagonR, and 17/20/25-Seater Travellers on WhatsApp: 6370962431.",
    images: ["/images/hero-highway.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: BUSINESS_INFO.name,
    description: BUSINESS_INFO.heroSubtitle,
    email: BUSINESS_INFO.email,
    telephone: `+91${BUSINESS_INFO.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Baruna, Rajkanika",
      addressLocality: "Kendrapara",
      addressRegion: "Odisha",
      postalCode: "754227",
      addressCountry: "IN",
    },
    areaServed: "Odisha, India",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+91${BUSINESS_INFO.whatsapp}`,
        contactType: "reservations",
        availableLanguage: ["English", "Odia", "Hindi"],
      },
    ],
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable}`}>
      <body className="flex min-h-dvh flex-col bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0e7fc0] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
        <ScrollRevealInit />
      </body>
    </html>
  );
}
