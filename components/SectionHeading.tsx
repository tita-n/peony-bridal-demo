import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const eyebrowColor = tone === "dark" ? "text-gold-soft" : "text-gold-deep";
  const titleColor = tone === "dark" ? "text-ivory" : "text-espresso";
  const leadColor = tone === "dark" ? "text-ivory/70" : "text-muted";

  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      <p
        className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] ${eyebrowColor} ${
          centered ? "justify-center" : ""
        }`}
      >
        <span aria-hidden className="h-px w-8 bg-current opacity-70" />
        {eyebrow}
        {centered ? <span aria-hidden className="h-px w-8 bg-current opacity-70" /> : null}
      </p>
      <h2
        className={`mt-4 font-serif text-4xl font-medium leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-[3.4rem] ${titleColor}`}
      >
        {title}
      </h2>
      {lead ? (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${leadColor} ${centered ? "mx-auto" : ""}`}>
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
