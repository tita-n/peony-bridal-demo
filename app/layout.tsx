import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { site, siteUrl } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const description =
  "Peony Bridal Boutique is a bridal boutique in Ikoyi, Lagos, for wedding dresses, veils and bridal accessories. Private 90-minute fittings, sizes 0 to 30, on-site alterations and nationwide delivery. Book an appointment.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Peony Bridal Boutique | Wedding Dresses in Ikoyi, Lagos",
    template: "%s | Peony Bridal Boutique",
  },
  description,
  keywords: [
    "bridal boutique Lagos",
    "wedding dresses Lagos",
    "wedding gowns Ikoyi",
    "Peony Bridal Boutique",
    "bridal accessories Nigeria",
    "bridal alterations Lagos",
    "veils Lagos",
    "bridal fitting Lagos",
  ],
  authors: [{ name: site.name, url: site.originalSite }],
  creator: "Vertex Studio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: site.name,
    title: "Peony Bridal Boutique | Wedding Dresses in Ikoyi, Lagos",
    description:
      "Wedding dresses, veils and bridal accessories in Ikoyi, Lagos. Private 90-minute fittings, sizes 0 to 30, on-site alterations. Book your appointment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peony Bridal Boutique | Wedding Dresses in Ikoyi, Lagos",
    description:
      "Wedding dresses, veils and bridal accessories in Ikoyi, Lagos. Private fittings by appointment.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "fashion",
};

export const viewport: Viewport = {
  themeColor: "#faf5ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-screen bg-ivory font-sans text-espresso antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-espresso focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
