import type { Metadata } from "next";
import Link from "next/link";
import Lookbook from "@/components/Lookbook";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { lookbook, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lookbook | Wedding Gowns in Lagos",
  description:
    "Browse the Peony Bridal Boutique lookbook: wedding gowns, lace mermaids, ball gowns and A-line dresses from our boutique in Ikoyi, Lagos. Book a private fitting to try them on.",
  alternates: { canonical: "/lookbook" },
  openGraph: {
    title: "Lookbook | Peony Bridal Boutique, Lagos",
    description:
      "Wedding gowns, lace mermaids, ball gowns and A-line dresses from Peony Bridal Boutique in Ikoyi, Lagos.",
    url: "/lookbook",
  },
};

export default function LookbookPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-16 md:pt-20">
        <section className="bg-ivory pb-10 pt-14 sm:pt-20 lg:pb-14">
          <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-deep">
                <span aria-hidden className="h-px w-8 bg-current opacity-70" />
                The lookbook
              </p>
              <h1 className="mt-4 max-w-3xl font-serif text-[2.85rem] font-medium leading-[0.98] tracking-[-0.015em] text-espresso sm:text-6xl xl:text-[4.6rem]">
                Gowns from our <em className="block font-light italic text-gold-deep">Lagos boutique.</em>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-cocoa sm:text-lg">
                Every gown below is from the Peony Bridal collection. Styles range from clean,
                classic silhouettes to full ball gowns and long-sleeve lace. We carry sizes 0 to
                30, and our seamstresses adjust the fit on site.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-ivory pb-20 lg:pb-28" aria-label="Lookbook photos">
          <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
            <Lookbook photos={lookbook} eagerCount={4} />

            <Reveal delay={120}>
              <div className="mt-16 flex flex-col items-center gap-6 border border-sand bg-cream/50 px-6 py-10 text-center">
                <p className="max-w-2xl font-serif text-3xl leading-snug text-espresso sm:text-4xl">
                  Found a gown you would love to try?{" "}
                  <em className="font-light italic text-gold-deep">Book a private fitting.</em>
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={site.booking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-espresso px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-gold-deep"
                  >
                    Book a fitting
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={whatsappLink("Hello Peony Bridal, I saw a gown in your lookbook and would like to ask about it.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-espresso/25 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                </div>
                <Link href="/#collections" className="link-line text-sm text-muted">
                  Explore the four collections
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
