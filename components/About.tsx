import Image from "next/image";
import { images } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { CheckIcon } from "./icons";

const reasons = [
  {
    title: "Affordable luxury",
    text: "Beautiful wedding dresses that will not break your budget. Every bride deserves to feel like royalty.",
  },
  {
    title: "Expert styling",
    text: "Our bridal consultants work one-on-one with you to find the dress that flatters your figure and matches your vision.",
  },
  {
    title: "Wide selection",
    text: "From size 0 to 30, we carry an extensive range of styles, sizes and price points to suit every bride.",
  },
  {
    title: "Stress-free experience",
    text: "A relaxed, pressure-free environment where you can take your time finding \u201cthe one\u201d with our caring team beside you.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-ivory py-20 lg:py-28" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[88rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Images */}
        <div className="relative lg:col-span-6">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-[86%] overflow-hidden bg-cream">
              <Image
                src={images.portrait}
                alt="Close-up of a bride in a strapless lace gown holding a white bouquet at Peony Bridal Boutique"
                fill
                sizes="(min-width: 1024px) 42vw, 86vw"
                className="object-cover object-[50%_35%] transition-transform duration-[1.4s] ease-out hover:scale-[1.03]"
              />
            </div>
            <div className="absolute -bottom-8 right-0 aspect-[4/5] w-[42%] overflow-hidden border-[6px] border-ivory bg-cream shadow-[0_30px_60px_-35px_rgba(42,30,25,0.6)] sm:-bottom-10">
              <Image
                src={images.mannequin}
                alt="Lace wedding gown with sheer sleeves on a mannequin inside the Peony Bridal Boutique, with more gowns on a rail behind"
                fill
                sizes="(min-width: 1024px) 20vw, 42vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute -left-4 -top-4 -z-10 hidden h-40 w-40 border border-gold/50 sm:block"
            />
          </Reveal>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="About Peony Bridal"
            title={
              <span id="about-title">
                A boutique made for <em className="font-light italic text-gold-deep">the yes.</em>
              </span>
            }
            lead="Peony Bridal is a boutique that specialises in wedding dresses and veils. We are dedicated to making dress shopping as easy and stress-free as possible, because finding your wedding dress is one of the most important decisions you will make as a bride."
          />
          <Reveal delay={100}>
            <p className="mt-5 max-w-xl leading-relaxed text-cocoa">
              Our carefully curated collection ranges from classic and traditional to modern
              and trendy. We bring together gowns from designers around the world and from
              talented Nigerian designers, so every bride can find a dress that reflects her
              style and personality.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={120 + index * 80}>
                <div className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-deep">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium leading-tight text-espresso">{reason.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{reason.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
