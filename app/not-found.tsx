import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex min-h-[70svh] items-center bg-ivory px-5 pb-20 pt-36 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-deep">
            404 &middot; Page not found
          </p>
          <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.02] text-espresso sm:text-6xl">
            This page has left <em className="font-light italic text-gold-deep">the boutique.</em>
          </h1>
          <p className="mt-5 leading-relaxed text-cocoa">
            The page you are looking for does not exist. Return to the home page or browse the
            lookbook to see our gowns.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-espresso px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-gold-deep"
            >
              Back to home
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex items-center justify-center border border-espresso/25 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-espresso transition-colors hover:border-espresso"
            >
              View lookbook
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
