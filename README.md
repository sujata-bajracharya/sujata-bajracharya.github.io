# Portfolio

A minimalist, editorial portfolio built with Next.js (App Router), React 19, Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Static hosting (Netlify, Cloudflare Pages, S3, GitHub Pages):

```bash
STATIC_EXPORT=1 npm run build   # outputs ./out
```

Vercel needs no configuration.

## Make it yours

All copy, projects, experience and links live in **`src/content/site.ts`**. Nothing personal is hard-coded in components.

1. Update `site` — name, role, email, domain (`url`, used for canonical URLs, sitemap and Open Graph), location and IANA time zone (drives the live clock in the rail).
2. Replace the six sample projects. Each one generates its own case study at `/work/[slug]`.
3. Edit `about`, `experience` and `expertise`.

### Using real project images

Project imagery is generated as SVG from each project's palette (`src/components/Artwork.tsx`) so the site works and looks finished before you have assets. To use photography or screenshots, put files in `public/work/<slug>/` and replace `<Artwork … />` with `next/image`, keeping the same wrapper classes (`aspect-[16/10]`, `aspect-[4/5]`) so the layout and reveal animation stay intact:

```tsx
<Image src={`/work/${p.slug}/cover.jpg`} alt="…" fill sizes="(min-width:1024px) 75vw, 100vw" className="object-cover" priority={i === 0} />
```

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F1F2EF` | Page background |
| `surface` | `#E5E7E3` | Image wells, hover rows, chips |
| `line` | `#CFD2CC` | Hairlines and dividers |
| `muted` | `#6A6D67` | Secondary text (4.9:1 on paper) |
| `ink` | `#1C1D1A` | Primary text and rules |
| `signal` | `#2F4BFF` | Focus rings and the availability dot only |

Type: **Geist Serif** for display and section titles, **Geist Sans** for reading, **Geist Mono** for small metadata. Fonts are self-hosted through the `geist` package — no runtime requests to font CDNs.

Layout: a fixed left rail (bio, live clock, availability) beside a scrolling content column, echoing a printed index page. On small screens the rail flows above the content.

## What's included

- Index with oversized hero statement, filterable work (All / Brand / Product) with layout animation, About, Experience, Expertise and Contact
- Case studies with metadata rail, context, problem, approach, gallery, outcomes, reflection and next-project link
- ⌘K / Ctrl K command menu: jump to sections and projects, copy email, open social links — fully keyboard operable with focus trapping and restore
- Cursor-following "View case study" label on fine pointers; images resolve from blur once as they enter view
- Accessibility: skip link, semantic landmarks, visible focus, `prefers-reduced-motion` respected (Framer Motion `reducedMotion="user"` plus CSS), live region for copy confirmation
- SEO: per-page metadata and canonical URLs, Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD (`Person`, `CreativeWork`)
- Performance: every route statically prerendered, no external images or font requests
