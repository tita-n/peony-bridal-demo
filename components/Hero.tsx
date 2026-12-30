import Image from "next/image";
import { images, site, whatsappLink } from "@/lib/site";
import { ArrowUpRightIcon, WhatsAppIcon } from "./icons";

const heroFacts = ["Sizes 0 – 30", "Monday – Saturday, by appointment", "Nationwide delivery"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory pt-16 md:pt-20" aria-labelledby="hero-title">
      <div className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        {/* Copy */}
        <div className="flex items-center px-5 pb-14 pt-12 sm:px-10 sm:pt-16 lg:col-span-6 lg:py-20 lg:pl-16 lg:pr-12 xl:pl-24">
          <div className="max-w-xl">
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-deep">
              <span aria-hidden className="h-px w-8 bg-current opacity-70" />
              Ikoyi, Lagos &middot; Bridal boutique
            </p>

            <h1
              id="hero-title"
              className="mt-6 font-serif text-[2.85rem] font-medium leading-[0.98] tracking-[-0.015em] text-espresso sm:text-6xl xl:text-[4.9rem]"
            >
              Your dream wedding{" "}
              <em className="block font-light italic text-gold-deep">begins here.</em>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-cocoa sm:text-lg">
              Peony Bridal Boutique is a bridal boutique in Ikoyi, Lagos, for wedding
              dresses, veils and bridal accessories. Book a private fitting and let our
              stylists help you find the gown that feels like you.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={site.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 bg-espresso px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:bg-gold-deep"
              >
                Book a fitting
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-espresso/25 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
              </a>
            </div>

            <ul className="mt-10 flex flex-col gap-x-7 gap-y-2.5 border-t border-sand pt-6 text-[12px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:flex-wrap">
              {heroFacts.map((fact) => (
                <li key={fact} className="flex items-center gap-2.5">
                  <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Image */}
        <div className="relative min-h-[26rem] sm:min-h-[34rem] lg:col-span-6 lg:min-h-full">
          <Image
            src={images.hero}
            alt="Bride in an off-shoulder wedding gown holding a bouquet of calla lilies, from the Peony Bridal Boutique collection in Lagos"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="hero-zoom object-cover object-[50%_22%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/5 to-transparent"
          />
          <figure className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
            <figcaption className="max-w-xs border-l border-gold/80 pl-4 text-ivory">
              <span className="block text-[10px] font-medium uppercase tracking-[0.28em] text-ivory/70">
                From the collection
              </span>
              <span className="mt-1 block font-serif text-2xl leading-tight">
                Off-shoulder gown, calla lily bouquet
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
