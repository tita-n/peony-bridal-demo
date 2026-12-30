# Peony Bridal Boutique — demo website brief

**Prepared by:** Vertex Studio (Titan) · **Date:** 30 December 2026
**Live site:** https://peony-bridal-demo.vercel.app
**Source repo:** https://github.com/tita-n/peony-bridal-demo (auto-deploys are not enabled; redeploy from Vercel or run `vercel --prod`)
**Vercel project:** `peony-bridal-demo` (account restorationmichael3@gmail.com / team "Restoration 's projects")

> This is a **sales demo**. It is not affiliated with or approved by Peony Bridal Boutique.

---

## 1. Confirmed facts (and where each one comes from)

The first research pass was blocked (web-search API down, Google captcha), so facts were
collected directly from the boutique's own live pages, fetched on 29–30 December 2026.

| Fact | Value | Source |
| --- | --- | --- |
| Business name | Peony Bridal Boutique | peonybridalboutique.com (title, footer) |
| What it is | Bridal boutique for wedding dresses, veils and bridal accessories | Home page: "a boutique that specializes in wedding dresses and veils" |
| Location | Ikoyi, Lagos, Nigeria — **no street address is published** | /contact/ and /about/ pages |
| Phone | +234 909 941 0000 | Home, contact page and `tel:` link in site code |
| WhatsApp | wa.me/2349099410000 | WhatsApp button in site code (a placeholder `2349012345678` also exists in the template — ignored) |
| Email | info@peonybridalboutique.com | Home and contact pages |
| Opening hours | Monday–Saturday: by appointment only. Sunday: closed. Weekend appointments available. | Home and contact pages |
| Online booking | tidycal.com/peonybridalboutique/appointment | "Book an Appointment" link in site header |
| Instagram | @peonybridalboutique — bio: "BEAUTIFUL WEDDING DRESSES & VEILS · Nationwide Delivery · MON-SAT = APPOINTMENT ONLY" | instagram.com/peonybridalboutique (search snippet) + footer links |
| Facebook | facebook.com/peonybridalboutique | Footer link on site |
| Services | 1) Bridal appointments: 90-minute private consultation, private fitting rooms, expert styling, complimentary alterations consultation, champagne/refreshments, weekend appointments. 2) Wedding dresses: sizes 0–30, classic to modern, designers worldwide and Nigerian designers. 3) Dress alterations: seamstresses on site, hem adjustments, bodice alterations, bustle creation, rush service. 4) Accessories: veils, headpieces, wraps, jackets, jewellery consultation, shoe fitting. Nationwide delivery. | Home page "Our Services" and "What to Expect" |
| Collections (named by the boutique) | Classic Elegance · Modern Romance · Bohemian Dreams · Glamorous Statements | Home page "Dress Collections" |
| Dress styles visible in their gallery | Off-shoulder and strapless ball gowns, A-line gowns, lace mermaid gowns, long-sleeve and high-neck lace, soft tulle skirts, long veils | Their gallery images (captions on the demo describe only what is visible) |
| Prices | **Not published anywhere.** Only "affordable luxury" / "price points to suit every bride" | Home page |
| Testimonials (3) | Sarah M., Jessica L., Maria R. — see note in section 2 | Published on the boutique's own home page |
| Other | "Customer reviews" link and "Visit Our Beautiful Boutique" heading exist on their contact page | peonybridalboutique.com/contact/ |

### Beware of look-alikes (not this business)
- `@peonybridal` on Instagram (≈4,690 followers) is a **Hong Kong** shop ("Block A, 7/F, Hoi To Court, Gloucester Road"). Not Lagos.
- `peonybridal.com` is parked. The real domain is **peonybridalboutique.com**.
- "Peony Bridals" (Facebook, 25 likes) and "Lè Couture Peony" are different businesses.

---

## 2. What could NOT be confirmed (left out of the site)

| Item | Status | What the demo does instead |
| --- | --- | --- |
| Street address | Not published on any page found | Shows "Ikoyi, Lagos, Nigeria" and a map of Ikoyi with an "Open in Google Maps" search link |
| Google Business listing & Google reviews | No listing found for this boutique on Google Maps (search returned other Lagos bridal shops) | No Google rating shown |
| Independent reviews (Yelp, Trustpilot, etc.) | None found | Testimonials come only from their own website |
| Testimonials are genuine customers | **Unverified.** The three quotes (Sarah M., Jessica L., Maria R.) are self-published by the boutique and read like template copy (first name + initial, no dates) | Included, with the line "Reviews as published on peonybridalboutique.com" under them. **Ask the owner to confirm or replace them before the pitch.** |
| Year founded | **Contradicts itself:** page text says "Founded in 2022" and "over 3 years of experience"; the page's meta description says "Founded in 2015" | Founding year is not shown anywhere on the demo |
| Prices / price range | Not published | No prices shown; JSON-LD uses `priceRange: "$$"` only as a neutral placeholder |
| Aso-ebi, bridesmaids, rentals | Not offered on their own site. A third-party list (janatribe.com, Dec 2025) says "sales and rentals of luxury wedding gowns" and "ready-to-wear gowns", but the boutique does not say this itself | **Not included.** Confirm with the owner before adding |
| Designers / awards | No designer names or awards published | None shown |
| Real follower count / engagement | Only a search snippet (592 followers, 108 posts) — not re-verified on Instagram itself | Not shown |

---

## 3. Images — where each one comes from

**All 18 photos are the boutique's own images**, taken from the gallery on
peonybridalboutique.com and served from their Cloudinary account
(`res.cloudinary.com/dglexutxk`). **No Unsplash or stock photos were used.**
Next.js resizes them at request time (AVIF/WebP) from their CDN.

| Demo file / use | Original file on peonybridalboutique.com |
| --- | --- |
| Hero (off-shoulder gown, calla lilies) | `PHOTO-2024-06-07-14-18-49_opf8rj.jpg` |
| About close-up / "Your appointment" band | `bride_holding_a_bouquet_ywttvy.jpg` |
| About inset (mannequin + rail) | `peony_bridal_boutique_lagos_nigeria_cyewp2.jpg` |
| Collection: Classic Elegance | `Peony_Bridal_Boutique_16_poj1a8.jpg` |
| Collection: Modern Romance | `Peony_Bridal_Boutique_4_nsehpw.jpg` |
| Collection: Bohemian Dreams | `Peony_Bridal_Boutique_2_crzcsd.jpg` |
| Collection: Glamorous Statements | `Peony_Bridal_Boutique_9_u3giyl.jpg` |
| Lookbook (12 more) | `Peony_Bridal_Boutique_11`, `_15`, `_13`, `_17`, `_3`, `_5`, `_8`, `_10`, `_6`, `_12`, `_1` (all with their Cloudinary suffixes, see `lib/site.ts`) |

Brand assets made for the demo:
- **Wordmark:** text, set in Cormorant Garamond, gold `#D8A010` sampled from the boutique's logo.
- **Favicon** (`app/icon.svg`): "PB" monogram in the same gold on ivory.
- **Open Graph image** (`app/opengraph-image.tsx`): generated at build time — wordmark + hero photo.

> Note: because photos are hot-linked from the boutique's Cloudinary account, they will
> break if the owner deletes them. Before going live for real, download them into
> `public/images/` (the `images` map in `lib/site.ts` is the only place to change).

---

## 4. What the site contains

- **Hero** — tagline "Your dream wedding begins here" (the boutique's own line), one primary CTA **Book a fitting** (their TidyCal link) and a **WhatsApp us** CTA.
- **Marquee strip** — wedding dresses · veils & headpieces · sizes 0–30 · on-site seamstresses · nationwide delivery · Ikoyi, Lagos.
- **About** — who they are + "why brides choose us" (4 points from their site).
- **Collections** — the 4 named collections with their own descriptions.
- **Services** — 4 real services only (appointments, gowns, alterations, veils & accessories).
- **Your appointment** — what to expect at the 90-minute private fitting.
- **Lookbook** — 12 looks on the home page, all 16 on `/lookbook`.
- **Reviews** — the 3 quotes from their site, with source note.
- **Visit** — address, opening hours, phone, WhatsApp, email, booking link, socials, Google map of Ikoyi.
- **Contact** — a form that opens WhatsApp with a ready-written message, plus call/book buttons.
- **Floating WhatsApp button** on every page.
- **SEO** — title/description per route, canonical, Open Graph + Twitter cards, generated OG image, JSON-LD (`ClothingStore`), `sitemap.xml`, `robots.txt`, `icon.svg`.
- **Motion** — scroll reveal, slow hero zoom, marquee, all switched off for `prefers-reduced-motion`.
- **Stack** — Next.js 16.5.3 (App Router), React 19.3.1, strict TypeScript, Tailwind CSS v4, `next/font` (Cormorant Garamond + Jost).

---

## 5. Deployment

| Item | Value |
| --- | --- |
| Live URL | https://peony-bridal-demo.vercel.app |
| Vercel project | `peony-bridal-demo` (production, team `restoration-s-projects`) |
| Deployment | `dpl_Dm3EQeBWcbRdVj63iinYN51HLXDx` — READY, alias assigned |
| Commit | `e0e691f` on `tita-n/peony-bridal-demo` (`main`) |
| Build | `next build` passed on Vercel (Next.js 16.5.3, Node 26.x) |

No Vercel token or sign-in was needed — the connected Vercel account was used.
Auto-deploy on push is **not** switched on for this project; push a new commit and
redeploy from the Vercel dashboard (or re-run the deployment for `main`).

---

## 6. Test results (final build, 30 Dec 2026)

Tested in a real Chromium browser at **1440×900 (desktop)** and **390×844 (mobile)**, plus HTTP checks.

### Routes

| Route | Status | Notes |
| --- | --- | --- |
| `/` | **200** | 20 images, 0 broken, no horizontal overflow (desktop & mobile) |
| `/lookbook` | **200** | 16 images, 0 broken, no horizontal overflow (desktop & mobile) |
| `/sitemap.xml` | **200** | Lists `/` and `/lookbook` |
| `/robots.txt` | **200** | Allows all, points to sitemap |
| `/icon.svg` | **200** | `image/svg+xml` |
| `/opengraph-image` | **200** | PNG 1200×630, `image/png` |
| `/this-page-does-not-exist` | **404** | Custom "This page has left the boutique." page renders |
| `/_next/image?url=<hero photo>` | **200** | AVIF served |

### Links and behaviour

| Check | Result |
| --- | --- |
| Floating WhatsApp button | Opens `https://api.whatsapp.com/send/?phone=2349099410000&text=Hello Peony Bridal…` ✔ |
| Contact form → "Send on WhatsApp" | Opens WhatsApp with name, interest, wedding date and message pre-filled ✔; status text updates ✔ |
| Phone links (`tel:`) | `tel:+2349099410000` ✔ |
| Map | Google Maps iframe renders Ikoyi, Lagos (desktop 747×781, mobile full width) ✔; "Open in Google Maps" link points to a search for Peony Bridal Boutique Ikoyi Lagos ✔ |
| Booking buttons | All point to `https://tidycal.com/peonybridalboutique/appointment` (href verified, not opened) |
| Instagram / Facebook / email | Correct hrefs verified (not opened) |
| Mobile menu | Opens, lists 7 links, closes with Escape ✔ |
| Console errors | None on `/` or `/lookbook` (the only 404 logged was the deliberate missing-page test) |
| Reveal animations | All sections revealed after scroll on both widths ✔ |

### Bugs found and fixed during testing

1. **Mobile horizontal overflow (16 px)** caused by the Instagram/Facebook handle row in the
   Visit section → row now wraps, handle moved to its own line, grid columns get `min-w-0`.
2. **Map iframe blank** — `google.com/maps?...&output=embed` answers with a 301 carrying
   `X-Frame-Options: SAMEORIGIN` → switched to the final, frameable `google.com/maps/embed?origin=mfe&pb=…` URL.
3. First lookbook photo still pointed at a removed local file → now uses the Cloudinary URL.

Screenshots are in `shots/` (`final-desktop-top.png`, `final-desktop-map.png`,
`final-lookbook.png`, `final-mobile-top.png`, `final-mobile-menu.png`, `final-mobile-map.png`).

---

## 7. What Titan still needs to do / confirm

1. **Street address** — ask the owner (not published). Then replace the Ikoyi map with the exact pin and add it to JSON-LD.
2. **Testimonials** — confirm the three quotes are from real customers, or replace them with real reviews (e.g. from their Instagram DMs or Google).
3. **Founding year** — the site says both 2015 and 2022; get the real year before using "since …".
4. **Rentals, aso-ebi, bridesmaids** — only a third-party blog mentions rentals; confirm whether they want these services added.
5. **Photos** — the demo uses the boutique's Cloudinary images directly. For a real launch, download them into `public/images/` and confirm the owner is happy for them to be used.
6. **Real logo file** — the demo uses a text wordmark in the brand gold; drop in the owner's vector logo if they have one.
7. **Own domain** — e.g. `peonybridalboutique.com` is already theirs; add it in Vercel → Domains when they approve.
8. **Vercel auto-deploy** — switch on Git deployments in the Vercel project settings so future pushes to `main` deploy automatically.
9. **Form handling (optional)** — the form opens WhatsApp; if they want email leads, add a form service.
