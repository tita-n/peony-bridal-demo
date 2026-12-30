import { testimonials } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { QuoteIcon } from "./icons";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-cream/60 py-20 lg:py-28"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Kind words"
          title={
            <span id="testimonials-title">
              What brides <em className="font-light italic text-gold-deep">tell us.</em>
            </span>
          }
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author} delay={index * 100} className="h-full">
              <figure className="flex h-full flex-col border border-sand bg-ivory p-8 lg:p-9">
                <QuoteIcon className="h-8 w-8 text-gold" />
                <blockquote className="mt-5 flex-1 font-serif text-[1.45rem] leading-snug text-espresso">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-sand pt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
                  <span aria-hidden className="h-px w-6 bg-gold" />
                  {testimonial.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mt-8 text-center text-xs uppercase tracking-[0.2em] text-muted/80">
            Reviews as published on peonybridalboutique.com
          </p>
        </Reveal>
      </div>
    </section>
  );
}
