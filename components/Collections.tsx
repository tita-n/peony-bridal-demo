import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowRightIcon } from "./icons";

export default function Collections() {
  return (
    <section
      id="collections"
      className="scroll-mt-24 bg-cream/60 py-20 lg:py-28"
      aria-labelledby="collections-title"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="The collections"
            title={
              <span id="collections-title">
                Four moods, one <em className="font-light italic text-gold-deep">aisle.</em>
              </span>
            }
            lead="From clean, timeless lines to gowns made for a grand entrance, our collection is grouped into four styles. Every gown is fitted to you in our private fitting rooms."
          />
          <Reveal delay={120} className="shrink-0">
            <Link
              href="/lookbook"
              className="link-line inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep"
            >
              View the full lookbook
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {collections.map((collection, index) => (
            <Reveal
              key={collection.name}
              delay={index * 90}
              className={index % 2 === 1 ? "lg:mt-12" : ""}
            >
              <article className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                  <Image
                    src={collection.image}
                    alt={collection.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-soft">
                      Collection {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[1.7rem] font-medium leading-tight text-ivory">
                      {collection.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{collection.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
