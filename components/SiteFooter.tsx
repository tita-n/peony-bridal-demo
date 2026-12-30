import Image from "next/image";
import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/images/logo.png"
              alt="Peony Bridal Boutique"
              width={318}
              height={43}
              className="h-9 w-auto"
            />
            <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-ivory/90">
              Wedding dresses, veils and bridal accessories in Ikoyi, Lagos.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/60">
              Private fittings by appointment, Monday to Saturday. Nationwide
              delivery available.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Peony Bridal Boutique on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Peony Bridal Boutique on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Peony Bridal Boutique on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-soft">Explore</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="link-line text-ivory/80 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-soft">Visit &amp; contact</h2>
            <ul className="mt-5 space-y-4 text-ivory/80">
              <li className="flex gap-3">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  {site.locality}, {site.region}, {site.country}
                </span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={site.phoneHref} className="link-line hover:text-ivory">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="link-line break-all hover:text-ivory">
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm text-ivory/60">
              Monday – Saturday: by appointment only
              <br />
              Sunday: closed
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p>Demo website design by Vertex Studio.</p>
        </div>
      </div>
    </footer>
  );
}
