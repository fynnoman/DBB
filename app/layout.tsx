import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { MenuOnlyProvider } from "@/components/MenuOnly";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingBar from "@/components/BookingBar";
import FloatingActions from "@/components/FloatingActions";
import ScrollNav from "@/components/ScrollNav";
import { site } from "@/lib/site";

const serif = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
  variable: "--font-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
  variable: "--font-sans",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  title: `${site.fullName} | ${site.descriptor} ${site.city}`,
  description:
    "Kardiologische Privatpraxis Dr. medic Denisa Babeanu-Bauer in Saarlouis. Echokardiographie, Speckle Tracking, Cardio-Onkologie, Frauenherz. Für Privatpatienten und Selbstzahler.",
  metadataBase: new URL("https://dbb-kardio.de"),
  applicationName: site.brand,
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    icon: "/logo.png?v=4",
    apple: "/logo.png?v=4",
  },
  openGraph: {
    title: `${site.brand} · ${site.descriptor} ${site.city}`,
    description:
      "Persönliche Kardiologie in Saarlouis. Für Privatpatienten und Selbstzahler.",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/logo.png?v=4", width: 512, height: 512 }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#fbfaf7" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: `${site.fullName} · ${site.descriptor}`,
  description:
    "Kardiologische Privatpraxis in Saarlouis. Echokardiographie, Speckle Tracking, Prävention, Cardio-Onkologie, Frauenherz.",
  medicalSpecialty: "Cardiovascular",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: "66740",
    addressLocality: "Saarlouis",
    addressCountry: "DE",
  },
  telephone: site.phone,
  email: site.email,
  areaServed: "Saarland, Saarlouis, Merzig, Saarbrücken",
  image: "/logo.png?v=4",
  priceRange: "GOÄ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-4 focus:left-4 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Zum Inhalt springen
        </a>
        <MenuOnlyProvider>
          <Header />
          <main id="main" className="relative">
            {children}
          </main>
          <BookingBar />
          <FloatingActions />
          <ScrollNav />
          <Footer />
        </MenuOnlyProvider>
      </body>
    </html>
  );
}
