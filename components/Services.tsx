import { services } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { CheckIcon } from "./icons";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-20 lg:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Services"
          title={
            <span id="services-title">
              Everything a bride needs, <em className="font-light italic text-gold-deep">in one place.</em>
            </span>
          }
          lead="From the first fitting to the final stitch, our team looks after your gown, your veil and your accessories."
          align="center"
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 80} className="bg-ivory">
              <article className="flex h-full flex-col p-7 sm:p-9 lg:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-4xl font-light text-gold">
                    {service.number}
                  </span>
                  <span aria-hidden className="h-px flex-1 bg-sand" />
                </div>
                <h3 className="mt-5 font-serif text-[1.85rem] font-medium leading-tight text-espresso">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cocoa">{service.description}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-sand/80 pt-5 text-sm text-muted sm:grid-cols-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 text-center text-sm text-muted">
            Not sure which gown suits your venue or body shape?{" "}
            <a
              href="#contact"
              className="link-line font-medium text-gold-deep"
            >
              Tell us about your wedding
            </a>{" "}
            and we will guide you at your fitting.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
