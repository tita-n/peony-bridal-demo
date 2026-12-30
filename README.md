# Peony Bridal Boutique — demo website

A sales-demo website for **Peony Bridal Boutique**, a bridal boutique in Ikoyi, Lagos, Nigeria.
Built by Vertex Studio as a cold-outreach pitch demo. All business facts, photos, contact
details, hours and reviews come from the boutique's own public pages. See [BRIEF.md](./BRIEF.md).

## Stack

- Next.js 16 (App Router), React 19, strict TypeScript
- Tailwind CSS v4
- `next/font` (Cormorant Garamond + Jost)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run typecheck
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, collections, services, appointment, lookbook preview, reviews, visit, contact |
| `/lookbook` | Full 16-photo lookbook |
| `/sitemap.xml`, `/robots.txt` | SEO files |
| `/opengraph-image` | Generated Open Graph image (1200×630) |
| `/icon.svg` | Favicon |

## Notes

- Photos are loaded from the boutique's own Cloudinary account (the same files used on
  peonybridalboutique.com), listed in `lib/site.ts`. Swapping to self-hosted files later only
  needs a change to `images` in `lib/site.ts` and `next.config.ts`.
- All editable business facts live in `lib/site.ts`.
- The contact form opens WhatsApp with a pre-filled message. No backend is used.
