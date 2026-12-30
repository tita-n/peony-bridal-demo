/**
 * All business facts live here. Every value below is taken from Peony Bridal
 * Boutique's own public pages (peonybridalboutique.com, Instagram, Facebook).
 * Nothing is invented. See BRIEF.md for sources.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://peony-bridal-demo.vercel.app";

export const site = {
  name: "Peony Bridal Boutique",
  shortName: "Peony Bridal",
  tagline: "Your dream wedding begins here",
  locality: "Ikoyi",
  region: "Lagos",
  country: "Nigeria",
  phoneDisplay: "+234 909 941 0000",
  phoneHref: "tel:+2349099410000",
  whatsappNumber: "2349099410000",
  email: "info@peonybridalboutique.com",
  instagram: "https://www.instagram.com/peonybridalboutique/",
  facebook: "https://www.facebook.com/peonybridalboutique/",
  booking: "https://tidycal.com/peonybridalboutique/appointment",
  originalSite: "https://www.peonybridalboutique.com",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=Peony+Bridal+Boutique+Ikoyi+Lagos",
  mapsEmbed:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sIkoyi,+Lagos,+Nigeria!6i13!3m1!1sen!5m1!1sen",
  hours: [
    { days: "Monday – Saturday", time: "By appointment only" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;

export function whatsappLink(
  text = "Hello Peony Bridal, I would like to book a bridal appointment.",
) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { label: "Collections", href: "/#collections" },
  { label: "Services", href: "/#services" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/#about" },
  { label: "Visit", href: "/#visit" },
  { label: "Contact", href: "/#contact" },
] as const;

export const marqueeItems = [
  "Wedding dresses",
  "Veils & headpieces",
  "Sizes 0 – 30",
  "On-site seamstresses",
  "Nationwide delivery",
  "Ikoyi, Lagos",
] as const;

/* ------------------------------------------------------------------ */
/* Photos — all 18 images are hosted on the boutique's own Cloudinary  */
/* account, the same files used on peonybridalboutique.com.            */
/* ------------------------------------------------------------------ */

const CLOUD = "https://res.cloudinary.com/dglexutxk/image/upload";

/** Build a Cloudinary delivery URL with automatic format and good quality. */
function cld(width: number, versionedFile: string) {
  return `${CLOUD}/f_auto,q_auto:good,w_${width}/${versionedFile}`;
}

export const images = {
  hero: cld(1400, "v1753926155/PHOTO-2024-06-07-14-18-49_opf8rj.jpg"),
  portrait: cld(1400, "v1753925271/bride_holding_a_bouquet_ywttvy.jpg"),
  mannequin: cld(800, "v1753926176/peony_bridal_boutique_lagos_nigeria_cyewp2.jpg"),
  classicBallGownVeil: cld(1000, "v1753625605/Peony_Bridal_Boutique_16_poj1a8.jpg"),
  straplessBallGownBouquet: cld(1000, "v1753625605/Peony_Bridal_Boutique_4_nsehpw.jpg"),
  tulleALine: cld(1000, "v1753625606/Peony_Bridal_Boutique_2_crzcsd.jpg"),
  laceSleeveBack: cld(1000, "v1753625606/Peony_Bridal_Boutique_9_u3giyl.jpg"),
  longSleeveLaceMermaid: cld(1000, "v1753625606/Peony_Bridal_Boutique_11_d6t4rh.jpg"),
  tulleBallGown: cld(1000, "v1753625605/Peony_Bridal_Boutique_15_wjjxrg.jpg"),
  straplessBallGown: cld(1000, "v1753625604/Peony_Bridal_Boutique_13_g0pojs.jpg"),
  satinALine: cld(1000, "v1753625605/Peony_Bridal_Boutique_17_hy19md.jpg"),
  ballGownBack: cld(1000, "v1753625604/Peony_Bridal_Boutique_3_o5ygw0.jpg"),
  offShoulderBouquet: cld(1000, "v1753625605/Peony_Bridal_Boutique_5_aiupi1.jpg"),
  sheerSleeveBallGown: cld(1000, "v1753625605/Peony_Bridal_Boutique_8_zmau7x.jpg"),
  highNeckLaceMermaid: cld(1000, "v1753625606/Peony_Bridal_Boutique_10_oteeyi.jpg"),
  structuredBallGown: cld(1000, "v1753625605/Peony_Bridal_Boutique_6_kzb5dd.jpg"),
  laceMermaid: cld(1000, "v1753625607/Peony_Bridal_Boutique_12_o00g4x.jpg"),
  offShoulderALine: cld(1000, "v1753625604/Peony_Bridal_Boutique_1_uhaap6.jpg"),
} as const;

/* ------------------------------------------------------------------ */
/* Collections — the four names and descriptions come from the         */
/* boutique's own home page.                                           */
/* ------------------------------------------------------------------ */

export const collections = [
  {
    name: "Classic Elegance",
    description:
      "Timeless designs with clean lines, luxurious fabrics and sophisticated silhouettes that never go out of style.",
    image: images.classicBallGownVeil,
    alt: "Bride in an off-shoulder ball gown with a long veil from the Classic Elegance collection at Peony Bridal Boutique, Lagos",
  },
  {
    name: "Modern Romance",
    description:
      "Contemporary styles with unique details, innovative fabrics and fashion-forward elements for the modern bride.",
    image: images.straplessBallGownBouquet,
    alt: "Bride in a strapless ball gown holding a bouquet from the Modern Romance collection at Peony Bridal Boutique, Lagos",
  },
  {
    name: "Bohemian Dreams",
    description:
      "Free-spirited designs with flowing fabrics, intricate lace and relaxed silhouettes, perfect for outdoor and destination weddings.",
    image: images.tulleALine,
    alt: "Bride in a soft flowing A-line gown from the Bohemian Dreams collection at Peony Bridal Boutique, Lagos",
  },
  {
    name: "Glamorous Statements",
    description:
      "Show-stopping gowns with dramatic trains, intricate beadwork and luxurious embellishments for the bride who wants to make an entrance.",
    image: images.laceSleeveBack,
    alt: "Back view of a lace-sleeve ball gown with a dramatic train from the Glamorous Statements collection at Peony Bridal Boutique, Lagos",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Services — only the services the boutique lists on its own site.    */
/* ------------------------------------------------------------------ */

export const services = [
  {
    number: "01",
    title: "Bridal appointments",
    description:
      "A private, 90-minute consultation with one-on-one styling in our fitting rooms. Complimentary refreshments are served, and weekend appointments are available.",
    points: [
      "One-on-one consultation",
      "Private fitting rooms",
      "Expert styling advice",
      "Complimentary alterations consultation",
    ],
  },
  {
    number: "02",
    title: "The gown",
    description:
      "Wedding dresses in sizes 0 to 30, from classic and traditional to modern and trendy, with price points to suit every bride.",
    points: [
      "Sizes 0 to 30",
      "Designers worldwide and Nigerian designers",
      "Classic to contemporary styles",
      "Gowns for every budget",
    ],
  },
  {
    number: "03",
    title: "Dress alterations",
    description:
      "Professional seamstresses on site make sure the gown fits you perfectly. Rush service is available.",
    points: [
      "Hem adjustments",
      "Bodice alterations",
      "Bustle creation",
      "Rush service available",
    ],
  },
  {
    number: "04",
    title: "Veils & accessories",
    description:
      "Finish the look with veils, headpieces, wraps and jackets, jewellery and shoes. Nationwide delivery is available.",
    points: [
      "Veils and headpieces",
      "Wraps and jackets",
      "Jewellery consultation",
      "Shoe fitting",
    ],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Lookbook — every photo comes from the boutique's own gallery.       */
/* Captions describe only what is visible in the photo.                */
/* ------------------------------------------------------------------ */

export type LookPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const lookbook: LookPhoto[] = [
  { src: images.hero, alt: "Bride in an off-shoulder wedding gown holding a bouquet of calla lilies at Peony Bridal Boutique, Lagos", caption: "Off-shoulder gown, calla lily bouquet" },
  { src: images.longSleeveLaceMermaid, alt: "Bride in a long-sleeve lace mermaid wedding gown at Peony Bridal Boutique, Lagos", caption: "Long-sleeve lace gown" },
  { src: images.tulleBallGown, alt: "Bride in a full tulle ball gown looking over her shoulder at Peony Bridal Boutique, Lagos", caption: "Full tulle ball gown" },
  { src: images.straplessBallGown, alt: "Bride in a strapless ball gown with a soft tulle skirt at Peony Bridal Boutique, Lagos", caption: "Strapless ball gown" },
  { src: images.satinALine, alt: "Bride in a clean satin A-line wedding gown at Peony Bridal Boutique, Lagos", caption: "Clean satin A-line" },
  { src: images.ballGownBack, alt: "Back view of a ball gown with a soft train at Peony Bridal Boutique, Lagos", caption: "Ball gown, back view" },
  { src: images.offShoulderBouquet, alt: "Bride in an off-shoulder A-line gown holding a bouquet at Peony Bridal Boutique, Lagos", caption: "Off-shoulder A-line" },
  { src: images.sheerSleeveBallGown, alt: "Bride in a long-sleeve ball gown holding a bouquet at Peony Bridal Boutique, Lagos", caption: "Sheer-sleeve ball gown" },
  { src: images.highNeckLaceMermaid, alt: "Bride in a high-neck long-sleeve lace mermaid gown at Peony Bridal Boutique, Lagos", caption: "High-neck lace gown" },
  { src: images.structuredBallGown, alt: "Bride in a structured off-shoulder ball gown at Peony Bridal Boutique, Lagos", caption: "Structured off-shoulder gown" },
  { src: images.laceMermaid, alt: "Bride in a lace mermaid gown with long sleeves at Peony Bridal Boutique, Lagos", caption: "Lace mermaid gown" },
  { src: images.offShoulderALine, alt: "Bride in an off-shoulder A-line wedding gown at Peony Bridal Boutique, Lagos", caption: "Off-shoulder A-line" },
  { src: images.straplessBallGownBouquet, alt: "Bride in a strapless ball gown holding a bouquet at Peony Bridal Boutique, Lagos", caption: "Strapless ball gown" },
  { src: images.classicBallGownVeil, alt: "Bride in an off-shoulder ball gown with a long veil at Peony Bridal Boutique, Lagos", caption: "Ball gown with long veil" },
  { src: images.tulleALine, alt: "Bride in a soft tulle A-line wedding gown at Peony Bridal Boutique, Lagos", caption: "Soft tulle A-line" },
  { src: images.laceSleeveBack, alt: "Back view of a lace-sleeve ball gown with a long train at Peony Bridal Boutique, Lagos", caption: "Lace sleeves, back view" },
];

/* The home page shows the first 12 looks; /lookbook shows all 16. */
export const lookbookPreview = lookbook.slice(0, 12);

/* ------------------------------------------------------------------ */
/* Testimonials — published by the boutique on its own home page.      */
/* ------------------------------------------------------------------ */

export const testimonials = [
  {
    quote:
      "The team at Peony Bridal made my dress shopping experience absolutely magical. They listened to my vision and helped me find a dress that was even more beautiful than I imagined!",
    author: "Sarah M.",
  },
  {
    quote:
      "I was worried about finding a dress within my budget, but Peony Bridal had so many gorgeous options. The staff was patient and never made me feel pressured.",
    author: "Jessica L.",
  },
  {
    quote:
      "From the moment I walked in, I felt like the most important bride in the world. The attention to detail and personalized service was incredible.",
    author: "Maria R.",
  },
] as const;

/* "What to expect" at an appointment — from the boutique's own site. */
export const appointmentPoints = [
  { label: "Duration", text: "A 90-minute private consultation" },
  { label: "Bring", text: "2–3 trusted friends or family members" },
  {
    label: "Wear",
    text: "Comfortable undergarments and shoes in your wedding-day height",
  },
  { label: "Enjoy", text: "Complimentary refreshments in a relaxed atmosphere" },
] as const;
