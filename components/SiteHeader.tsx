"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./icons";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-sand/80 bg-ivory/95 shadow-[0_10px_40px_-30px_rgba(42,30,25,0.5)] backdrop-blur-md"
          : "border-b border-transparent bg-ivory/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between px-5 sm:px-8 md:h-20 lg:px-12">
        <Link
          href="/"
          aria-label="Peony Bridal Boutique — home"
          onClick={() => setOpen(false)}
          className="relative block shrink-0"
        >
          <Image
            src="/images/logo.png"
            alt="Peony Bridal Boutique"
            width={318}
            height={43}
            priority
            className="h-7 w-auto md:h-8"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="link-line text-[12px] font-medium uppercase tracking-[0.2em] text-cocoa transition-colors hover:text-espresso"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center bg-espresso px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-gold-deep sm:inline-flex"
          >
            Book a fitting
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-espresso/15 text-espresso transition-colors hover:border-gold-deep hover:text-gold-deep lg:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-sand/80 bg-ivory/98 backdrop-blur-md lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-[88rem] px-5 py-4 sm:px-8">
          <ul className="divide-y divide-sand/70">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-serif text-2xl text-espresso"
                >
                  {item.label}
                  <span aria-hidden className="text-base text-gold">
                    &#8599;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={site.booking}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center bg-espresso px-5 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory"
          >
            Book a fitting
          </a>
          <p className="mt-4 pb-2 text-center text-xs uppercase tracking-[0.2em] text-muted">
            {site.locality}, {site.region} &middot; By appointment
          </p>
        </nav>
      </div>
    </header>
  );
}
