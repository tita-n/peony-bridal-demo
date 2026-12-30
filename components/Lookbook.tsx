import Image from "next/image";
import Reveal from "./Reveal";
import type { LookPhoto } from "@/lib/site";

type LookbookProps = {
  photos: LookPhoto[];
  /** The first "eager" photos load immediately (used above the fold). */
  eagerCount?: number;
};

export default function Lookbook({ photos, eagerCount = 0 }: LookbookProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {photos.map((photo, index) => (
        <Reveal key={photo.src} delay={(index % 4) * 70}>
          <figure className="group relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1280px) 23vw, (min-width: 768px) 31vw, 48vw"
                loading={index < eagerCount ? "eager" : "lazy"}
                className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block font-serif text-xl leading-tight text-ivory">
                  {photo.caption}
                </span>
                <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft">
                  Peony Bridal Boutique
                </span>
              </figcaption>
            </div>
            {/* Caption below the photo for touch screens, where hover is not available. */}
            <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 md:hidden">
              <span className="font-serif text-base leading-tight text-espresso">{photo.caption}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
