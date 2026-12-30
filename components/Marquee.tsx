import { marqueeItems } from "@/lib/site";

function Row() {
  return (
    <ul className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 whitespace-nowrap px-8 text-[11px] font-medium uppercase tracking-[0.3em] text-ivory/85 sm:text-xs"
        >
          {item}
          <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="marquee overflow-hidden border-y border-gold/20 bg-espresso py-4">
      <div className="animate-marquee flex w-max" aria-hidden="true">
        <Row />
        <Row />
      </div>
      <span className="sr-only">
        Wedding dresses, veils and headpieces, sizes 0 to 30, on-site seamstresses,
        nationwide delivery, Ikoyi, Lagos.
      </span>
    </div>
  );
}
