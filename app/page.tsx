import type { Metadata } from "next";
import Link from "next/link";
import About from "@/components/About";
import Appointment from "@/components/Appointment";
import Collections from "@/components/Collections";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Lookbook from "@/components/Lookbook";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Services from "@/components/Services";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Testimonials from "@/components/Testimonials";
import Visit from "@/components/Visit";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ArrowRightIcon } from "@/components/icons";
import { images, lookbookPreview, site, siteUrl, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "@id": `${siteUrl}/#boutique`,
  name: site.name,
  description:
    "Bridal boutique in Ikoyi, Lagos, for wedding dresses, veils and bridal accessories. Private fittings by appointment, sizes 0 to 30, on-site alterations and nationwide delivery.",
  url: siteUrl,
  telephone: "+2349099410000",
  email: site.email,
  image: images.hero,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressRegion: site.region,
    addressCountry: "NG",
  },
  areaServed: ["Lagos", "Nigeria"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      description: "By appointment only",
    },
  ],
  sameAs: [site.instagram, site.facebook, site.originalSite],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bridal appointments and private fittings" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding dresses, sizes 0 to 30" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dress alterations" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Veils and bridal accessories" } },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Collections />
        <Services />
        <Appointment />

        {/* Lookbook preview */}
        <section id="lookbook" className="scroll-mt-24 bg-ivory py-20 lg:py-28" aria-labelledby="lookbook-title">
          <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Lookbook"
                title={
                  <span id="lookbook-title">
                    Recent looks from <em className="font-light italic text-gold-deep">the boutique.</em>
                  </span>
                }
                lead="A selection of gowns from our collection. Every dress is fitted to the bride in our private fitting rooms, and our seamstresses adjust the fit on site."
              />
              <Reveal delay={120} className="shrink-0">
                <Link
                  href="/lookbook"
                  className="link-line inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep"
                >
                  See all looks
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            <div className="mt-12">
              <Lookbook photos={lookbookPreview} />
            </div>

            <Reveal delay={120}>
              <div className="mt-12 flex flex-col items-center justify-between gap-5 border border-sand bg-cream/50 px-6 py-7 text-center sm:flex-row sm:text-left">
                <p className="max-w-xl font-serif text-2xl leading-snug text-espresso sm:text-[1.7rem]">
                  Seen a gown you love? Book a fitting and try it on in person.
                </p>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <a
                    href={site.booking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-espresso px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-gold-deep"
                  >
                    Book a fitting
                  </a>
                  <a
                    href={whatsappLink("Hello Peony Bridal, I saw a gown in your lookbook and would like to ask about it.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-espresso/25 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-espresso transition-colors hover:border-espresso"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Testimonials />
        <Visit />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
