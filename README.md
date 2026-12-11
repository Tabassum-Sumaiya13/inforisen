# Inforisen — SMM Panel Landing Page

A responsive, single-page marketing site for **Inforisen**, an SMM (social media marketing) panel. 

Live: https://inforisen-five.vercel.app/ 

## Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| Next.js (App Router) | 16.5.1 | React framework, routing, build |
| React / React DOM | 19.3.1 | UI library |
| TypeScript | 5.x | Static typing (strict mode) |
| Tailwind CSS | 4.3.3 | Utility-first styling, CSS-first config |
| Framer Motion | 15.x | Animation and scroll effects |
| Lenis | 1.3.x | Smooth scrolling |
| Lucide React | 1.x | Icons |
| clsx + tailwind-merge | 2.x / 3.x | Safe class-name composition (`cn()`) |
| ESLint | 10.x | Linting (`eslint-config-next`) |


## Project Structure

```text
inforisen/
├── public/
│   ├── icons/                 # Theme-toggle art, lock icon
│   └── images/                # Section imagery (hero, services, payments, …)
├── src/
│   ├── app/
│   │   ├── globals.css        # Tailwind v4 theme, colour tokens, global styles
│   │   ├── layout.tsx         # Root layout: fonts, metadata, theme init script
│   │   └── page.tsx           # Home page — section order only
│   ├── components/
│   │   ├── layout/            # Header, Footer, ThemeToggle
│   │   ├── motion/            # FloatingStars, Magnetic, SmoothScroll, …
│   │   ├── sections/          # One component per page section (+ subfolders)
│   │   ├── social-media/      # Shared accordion used by two sections
│   │   └── ui/                # Button, Tag, Container, SectionHeading, …
│   ├── data/                  # Typed content data (copy, lists, asset paths)
│   ├── hooks/                 # useActiveSection
│   └── lib/                   # cn(), site constants (nav links)
├── home-structure.json        # Figma structure export used as design reference
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── package.json
├── design-spec.md` (detailed Figma measurements and section states) - maintainer reference 
```
## Prerequisites

- **Node.js** — tested locally with v24.18.0 (use a current LTS release)
- **npm** — tested locally with 11.16.0

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Tabassum-Sumaiya13/inforisen.git
cd inforisen

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page hot-reloads as you edit files under `src/`.





## Configuration



### Next.js Config

`next.config.ts` enables:

- `cacheComponents` (Cache Components)
- `partialPrefetching`
- A Turbopack CSS loader rule for Tailwind (`@tailwindcss/turbopack`)



## Deployment

The site is a standard Next.js production build with no environment variables, so it can be deployed to Vercel or any Node.js host:

```bash
npm run build   # build command
npm run start   # start command (serves on port 3000 by default)
```

