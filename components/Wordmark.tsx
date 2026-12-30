type WordmarkProps = {
  className?: string;
};

/**
 * Text wordmark in the brand palette (gold #d8a010, sampled from the Peony
 * Bridal logo, set in Cormorant Garamond).
 */
export default function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span className="font-serif text-[1.6rem] font-semibold uppercase leading-none tracking-[0.06em] text-gold md:text-[1.8rem]">
        Peony Bridal
      </span>
      <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.52em] text-muted md:mt-1.5 md:text-[0.6rem]">
        Boutique &middot; Lagos
      </span>
    </span>
  );
}
