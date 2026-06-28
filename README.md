# Nova — Animated Portfolio

A fresh, dark, animation-heavy personal portfolio built with **Vite + React + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scroll. Inspired by modern Framer-style portfolios.

## Features

- Buttery **Lenis smooth scrolling** with animated anchor navigation
- **Scroll-reveal** word-by-word statement animation
- **Magnetic buttons** that follow the cursor
- Infinite **marquees**
- Featured work list with a **cursor-following preview**
- Animated hero with masked text reveal, parallax, and a live availability clock
- Services, testimonials, blog ("Thoughts"), and a contact form
- Fully responsive, with a subtle film-grain overlay and `prefers-reduced-motion` support

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # type-check + production build into /dist
npm run preview  # preview the production build
```

## Customizing

Everything textual lives in one place — edit **`src/lib/config.ts`**:

- `site` — your name, role, location, email, socials
- `about` — intro paragraphs
- `statement` — the big animated sentence
- `services`, `projects`, `testimonials`, `thoughts`, `nav`

Theme colors and fonts are defined in **`src/index.css`** under the `@theme` block
(`--color-ink`, `--color-paper`, `--color-accent`, fonts). Swap the Google Fonts
link in `index.html` to change typography.

## Structure

```
src/
  App.tsx                 # assembles all sections
  lib/config.ts           # ← all your content
  components/
    SmoothScroll.tsx       # Lenis provider + anchor scrolling
    Navbar.tsx  Hero.tsx  About.tsx  Statement.tsx
    Services.tsx  Work.tsx  Testimonials.tsx  Thoughts.tsx
    Contact.tsx  Footer.tsx
    Marquee.tsx  MagneticButton.tsx   # reusable animation pieces
```
