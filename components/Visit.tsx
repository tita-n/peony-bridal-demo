import { site, whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "./icons";

export default function Visit() {
  return (
    <section id="visit" className="scroll-mt-24 bg-ivory py-20 lg:py-28" aria-labelledby="visit-title">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Visit the boutique"
          title={
            <span id="visit-title">
              Find us in <em className="font-light italic text-gold-deep">Ikoyi, Lagos.</em>
            </span>
          }
          lead="Our boutique sits in the Ikoyi area of Lagos and is easy to reach from across the city. Visits are private and by appointment, so please book before you travel."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Details */}
          <div className="min-w-0 lg:col-span-5">
            <div className="grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-1">
              {/* Address */}
              <Reveal className="bg-ivory">
                <div className="flex h-full gap-5 p-7">
                  <PinIcon className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
                  <div>
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">Address</h3>
                    <address className="mt-2 not-italic">
                      <span className="block font-serif text-2xl leading-tight text-espresso">
                        Peony Bridal Boutique
                      </span>
                      <span className="mt-1 block text-cocoa">
                        {site.locality}, {site.region}
                        <br />
                        {site.country}
                      </span>
                    </address>
                    <a
                      href={site.mapsSearch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep"
                    >
                      Open in Google Maps
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>

              {/* Hours */}
              <Reveal delay={80} className="bg-ivory">
                <div className="flex h-full gap-5 p-7">
                  <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
                  <div className="w-full">
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">Opening hours</h3>
                    <dl className="mt-3 space-y-2.5">
                      {site.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-baseline justify-between gap-4 border-b border-sand/70 pb-2.5 last:border-0 last:pb-0"
                        >
                          <dt className="text-cocoa">{row.days}</dt>
                          <dd className="text-right font-medium text-espresso">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-sm text-muted">Weekend appointments are available.</p>
                  </div>
                </div>
              </Reveal>

              {/* Phone + WhatsApp */}
              <Reveal delay={160} className="bg-ivory">
                <div className="flex h-full gap-5 p-7">
                  <PhoneIcon className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
                  <div>
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">Call or WhatsApp</h3>
                    <a
                      href={site.phoneHref}
                      className="link-line mt-2 block font-serif text-2xl leading-tight text-espresso"
                    >
                      {site.phoneDisplay}
                    </a>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={site.phoneHref}
                        className="inline-flex items-center gap-2 border border-espresso/20 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                      >
                        <PhoneIcon className="h-4 w-4" />
                        Call now
                      </a>
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#25d366]/50 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:border-[#25d366] hover:bg-[#25d366] hover:text-white"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Email + booking + socials */}
              <Reveal delay={240} className="bg-ivory">
                <div className="flex h-full gap-5 p-7">
                  <CalendarIcon className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
                  <div className="min-w-0 w-full">
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">Book &amp; follow</h3>
                    <ul className="mt-3 space-y-2.5 text-cocoa">
                      <li>
                        <a
                          href={site.booking}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-line inline-flex items-center gap-2 text-espresso"
                        >
                          Book online with TidyCal
                          <ArrowUpRightIcon className="h-3.5 w-3.5 text-gold-deep" />
                        </a>
                      </li>
                      <li>
                        <a href={`mailto:${site.email}`} className="link-line inline-flex items-center gap-2 break-all">
                          <MailIcon className="h-4 w-4 shrink-0 text-gold-deep" />
                          {site.email}
                        </a>
                      </li>
                    </ul>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Peony Bridal Boutique on Instagram (@peonybridalboutique)"
                        className="inline-flex h-10 w-10 items-center justify-center border border-espresso/15 text-cocoa transition-colors hover:border-gold-deep hover:text-gold-deep"
                      >
                        <InstagramIcon className="h-4.5 w-4.5" />
                      </a>
                      <a
                        href={site.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Peony Bridal Boutique on Facebook"
                        className="inline-flex h-10 w-10 items-center justify-center border border-espresso/15 text-cocoa transition-colors hover:border-gold-deep hover:text-gold-deep"
                      >
                        <FacebookIcon className="h-4.5 w-4.5" />
                      </a>
                    </div>
                    <p className="mt-3 break-all text-xs uppercase tracking-[0.16em] text-muted">
                      @peonybridalboutique
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Map */}
          <Reveal delay={120} className="min-w-0 lg:col-span-7">
            <div className="relative h-full min-h-[22rem] overflow-hidden border border-sand bg-cream">
              <iframe
                title="Google Map showing Ikoyi, Lagos, Nigeria — the area where Peony Bridal Boutique is located"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
