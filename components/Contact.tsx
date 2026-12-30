import { site, whatsappLink } from "@/lib/site";
import AppointmentForm from "./AppointmentForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowUpRightIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-cream/60 py-20 lg:py-28"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto grid max-w-[88rem] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title={
              <span id="contact-title">
                Ready to find <em className="font-light italic text-gold-deep">the one?</em>
              </span>
            }
            lead="Book a 90-minute private appointment, call the boutique, or send us a WhatsApp message. We will help you plan your visit and answer any question about gowns, sizing or alterations."
          />

          <Reveal delay={120}>
            <div className="mt-9 space-y-3">
              <a
                href={site.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border border-espresso/20 bg-ivory px-6 py-5 transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
              >
                <span>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-muted transition-colors group-hover:text-gold-soft">
                    Book online
                  </span>
                  <span className="mt-1 block font-serif text-2xl leading-tight">Book a fitting</span>
                </span>
                <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-gold-deep transition-colors group-hover:text-gold" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border border-espresso/20 bg-ivory px-6 py-5 transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
              >
                <span>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-muted transition-colors group-hover:text-gold-soft">
                    Chat on WhatsApp
                  </span>
                  <span className="mt-1 block font-serif text-2xl leading-tight">{site.phoneDisplay}</span>
                </span>
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-gold-deep transition-colors group-hover:text-gold" />
              </a>
              <a
                href={site.phoneHref}
                className="group flex items-center justify-between gap-4 border border-espresso/20 bg-ivory px-6 py-5 transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
              >
                <span>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-muted transition-colors group-hover:text-gold-soft">
                    Call the boutique
                  </span>
                  <span className="mt-1 block font-serif text-2xl leading-tight">{site.phoneDisplay}</span>
                </span>
                <PhoneIcon className="h-5 w-5 shrink-0 text-gold-deep transition-colors group-hover:text-gold" />
              </a>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted">
              Opening hours: Monday to Saturday, by appointment only. Sunday, closed.
              <br />
              Email:{" "}
              <a href={`mailto:${site.email}`} className="link-line text-espresso">
                {site.email}
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <AppointmentForm />
        </Reveal>
      </div>
    </section>
  );
}
