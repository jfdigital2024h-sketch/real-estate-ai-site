# Meridian Real Estate

A production-ready, single-page real estate marketing site built with **Next.js 16**, **Tailwind CSS v4**, **Framer Motion**, and **TypeScript**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables required.

## Project Structure

```
app/
  page.tsx                  Home page (assembles all sections)
  layout.tsx                Root layout — fonts, metadata
  globals.css               Tailwind theme tokens
  properties/
    page.tsx                Full listings page with sidebar filters
    [id]/page.tsx           Property detail page (statically generated)
    [id]/InquiryForm.tsx    Viewing-request form (client component)

components/
  layout/
    Navbar.tsx              Sticky navbar — transparent-over-hero, solid on scroll, hamburger on mobile
    Footer.tsx              Footer with columns and social links
  sections/
    Hero.tsx                Full-viewport hero with parallax image panel
    StatsBar.tsx            Animated count-up stats strip
    FeaturedProperties.tsx  6-card grid (#listings)
    WhyChooseUs.tsx         4 feature blocks + pull quote (#features)
    HowItWorks.tsx          4-step process timeline (#how-it-works)
    Testimonials.tsx        3 testimonial cards on dark background (#testimonials)
    ContactSection.tsx      Split layout: contact info + validated form (#contact)
  ui/
    AnimatedSection.tsx     Scroll-entrance wrapper (respects prefers-reduced-motion)
    Button.tsx              Solid / outline variants
    PropertyCard.tsx        Listing card with hover lift
    SectionLabel.tsx        Small all-caps label

lib/
  properties.ts             All mock property data + helper functions
  types.ts                  Shared TypeScript interfaces
```

## Customisation

### Colors

Edit `app/globals.css` — the `@theme` block defines all palette tokens:

```css
@theme {
  --color-cream:      #F7F4EE;   /* page background */
  --color-ink:        #1A1A18;   /* primary text / dark sections */
  --color-slate:      #4A4A45;   /* secondary text */
  --color-gold:       #C9A84C;   /* accent — buttons, icons, highlights */
  --color-gold-light: #E8D9A8;
  --color-border:     #E2DDD5;
}
```

The same tokens are mirrored in `tailwind.config.ts` for IDE autocomplete.

### Fonts

Fonts load in `app/layout.tsx` via `next/font/google`. To swap them, replace `Cormorant_Garamond` and/or `Inter` with any Google Font and update the CSS variable names in `globals.css`.

### Listings

All property data lives in `lib/properties.ts` as a typed array. Each entry follows the `Property` interface in `lib/types.ts`. To add or edit a listing:

1. Copy an existing entry in the `properties` array.
2. Assign a unique `id` string.
3. Use any Unsplash source URL for `image` (already allowed in `next.config.ts`).
4. Set `featured: true` to include it in the homepage grid (first 6 featured items are shown).

### Agent / Brand Details

| What | Where |
|------|-------|
| Logo name | `components/layout/Navbar.tsx` |
| Site title & description | `app/layout.tsx` (metadata export) |
| Contact info (phone, email, address) | `components/sections/ContactSection.tsx` → `contactDetails` |
| Hero stats | `components/sections/Hero.tsx` → `heroStats` |
| Stats bar numbers | `components/sections/StatsBar.tsx` → `stats` |
| Testimonials | `components/sections/Testimonials.tsx` → `testimonials` |
| Feature blocks | `components/sections/WhyChooseUs.tsx` → `features` |

## Scripts

| Command | Action |
|---------|--------|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint check |
