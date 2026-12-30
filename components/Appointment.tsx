import Image from "next/image";
import { appointmentPoints, images, site, whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";
import { ArrowUpRightIcon, WhatsAppIcon } from "./icons";

export default function Appointment() {
  return (
    <section className="relative overflow-hidden bg-espresso text-ivory" aria-labelledby="appointment-title">
      <div className="mx-auto grid max-w-[88rem] lg:grid-cols-12">
        {/* Image */}
        <div className="relative min-h-[22rem] sm:min-h-[30rem] lg:col-span-5 lg:min-h-[42rem]">
          <Image
            src={images.portrait}
            alt="Bride holding a bouquet of white roses in a strapless lace wedding gown from Peony Bridal Boutique"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[50%_30%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/20 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-espresso/40"
          />
        </div>

        {/* Copy */}
        <div className="px-5 py-16 sm:px-10 lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-24 xl:px-24">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-soft">
              <span aria-hidden className="h-px w-8 bg-current opacity-70" />
              Your appointment
            </p>
            <h2
              id="appointment-title"
              className="mt-4 max-w-xl font-serif text-4xl font-medium leading-[1.05] tracking-[-0.01em] text-ivory sm:text-5xl lg:text-[3.4rem]"
            >
              Ninety private minutes,{" "}
              <em className="font-light italic text-gold-soft">all about you.</em>
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ivory/70">
              Your visit is a private, one-on-one consultation with a bridal stylist. Here is
              what to expect when you arrive at the boutique.
            </p>
          </Reveal>

          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {appointmentPoints.map((point, index) => (
              <Reveal key={point.label} delay={100 + index * 80}>
                <dt className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-soft">
                  {point.label}
                </dt>
                <dd className="mt-2 border-t border-ivory/15 pt-3 font-serif text-xl leading-snug text-ivory/90 sm:text-2xl">
                  {point.text}
                </dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={200}>
            <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={site.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 bg-gold px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-espresso transition-colors duration-300 hover:bg-ivory"
              >
                Book your appointment
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={whatsappLink("Hello Peony Bridal, I would like to ask about an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-ivory/25 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-espresso"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Ask a question
              </a>
            </div>
            <p className="mt-5 text-sm text-ivory/55">
              Weekend appointments are available. Monday to Saturday, by appointment only.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
