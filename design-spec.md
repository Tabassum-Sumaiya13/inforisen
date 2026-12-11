# Inforisen Design Spec (updated)
 
Source: Figma file `gyUxp8i31YmPyh7k5H9p1S`, page "Home" (node `1:9521`).
Canvas: **1920px wide**, total height ~**18,908px**. Content box: **1400px**, centered. Side padding: **260px**.
Values come from the Figma plugin JSON, the Figma MCP (screenshots, metadata) and the original code export. Nothing is guessed unless marked **(estimated)**.
 
Stack: Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4 + framer-motion + lucide-react. Current manifest versions: Next.js 16.5.1, React/React DOM 19.3.1, Tailwind CSS 4.3.3, TypeScript 5.x, Framer Motion 15.x. Check `package.json` before relying on these versions.
 
## Frontend implementation rules

- Build reusable UI and layout components for patterns used more than once. Keep components focused and small; split complex sections into meaningful subcomponents rather than growing one large component.
- Keep substantial/reused section copy and content in typed arrays or data objects under `src/data/`; render repeated content with `.map()` and stable keys. Small presentation-only arrays can stay beside the component that uses them.
- Define TypeScript types for component props and content data. Preserve the strict TypeScript settings in `tsconfig.json`; avoid `any`.
- Use the theme color tokens defined in `globals.css` for component colors. Do not add hard-coded color values in component classes or inline styles; add or reuse a token when a color is needed. Existing literals are legacy exceptions to migrate as affected components are touched, without changing the Figma appearance unintentionally.
- Make every section responsive across mobile, tablet, and desktop, following the existing Tailwind breakpoint patterns.
- Add only 2–3 purposeful creative touches to a new section, such as a soft hero parallax, floating shapes or gradients, staggered reveal, subtle card hover lift, or a navbar that hides on scroll. Avoid adding effects that distract from content; preserve the established site-wide effects.
- Respect `prefers-reduced-motion` for animations and preserve keyboard and semantic accessibility.

## Project implementation reference

- The App Router entry is `src/app/page.tsx`. Keep the page component focused on ordering sections; put section UI in `src/components/sections/`, reusable layout/UI in `src/components/layout/` and `src/components/ui/`, and reusable section content/types in `src/data/`.
- The header is rendered before `<main>`. The main column uses `gap-section`; sections that touch in Figma belong in the same child wrapper. Each section owns its own internal padding and should not add an extra outer margin to recreate the group gap.
- Current `page.tsx` groups Hero + Global Growth + Counter in one wrapper, then sections 7–13 in a second wrapper (Advantages `#advantages`, SMM Provider, Key Power, Social Media, Affiliate, Why Users Choose Us, and a second `Advantages` with id `key-features`). Client Feedback (#14) is a separate `<main>` child. Best Provider (#15) and FAQ (#16) share their own wrapper. Blogs (#17) and Payment Gateways (#18) are separate direct `<main>` children, and the Footer (#19) is rendered **outside** `<main>` (it owns its top spacing with `mt-section`).
- All Figma Home sections are now built. Blogs (#17), Payment Gateways (#18) and Footer (#19) were added last; the Footer background and social icons were screenshot-verified at desktop (1920px) and mobile (390px).
- Check in-page links when adding sections or forms. The header links `#home`, `#service`, `#api`, `#about`, `#contact`, and `#blog`; `#blog` (Blogs section) and `#contact` (Footer) now resolve. `#api`, `#signup`, `#signin`, and `#pricing` currently have no matching section. Several CTAs also point to future targets such as `#signup`, `#signin`, and `#pricing`.
- Prefer Server Components by default. Add `"use client"` only for browser APIs, React state/effects, interactive controls, or Framer Motion hooks/components that need it.
- Use `@/` as the alias for `src/`. Use `cn()` from `src/lib/cn.ts` to combine Tailwind classes safely.
- Put static assets in `public/` and reference them from the site root (for example, `/images/how-to-use/World Map.png`). Use `next/image` for raster and SVG image elements unless the SVG must be inline or CSS.
- `next.config.ts` enables `cacheComponents`, partial prefetching, and the Tailwind Turbopack CSS loader. Check the installed Next.js documentation and `AGENTS.md` before changing Next-specific APIs or configuration.
- Useful commands from `package.json`: `npm run dev`, `npm run lint`, `npm run build`. There is currently no test script in the package manifest; do not report tests as run unless a test runner is added and invoked.
 
---
 
## Progress
 
| # | Section | Node ID | Height | Status |
|---|---|---|---|---|
| 0 | Header | 1:12089 | 88 | Done (with working theme toggle) |
| 1 | Hero | 1:9524 | 960 | Done |
| 2 | #1 Global Growth Platform | 1:9580 | 395 | Done |
| 3 | Counter | 1:9610 | 672 | Done |
| 4 | SMM Panel Services | 1:9696 | 1205 | Done (13 working tabs) |
| 5 | How to Use Our SMM Panel | 1:9800 | 1150 | Done (implementation has 5 of the 6 specified steps; see open discrepancies) |
| 6 | Payment Methods | 1:10636 | 843 | Done |
| 7 | Advantages of Using / Key Features | 1:10748 | 914 | Done (implemented with Key Features content) |
| 8 | SMM Panel Services Provider | 1:10817 | 705 | Done |
| 9 | The Key Power | 1:10893 | 1607 | Done (9-card grid; verify against Figma) |
| 10 | Social Media Marketing | 1:11131 | 932 | Done (benefit accordion) |
| 11 | Affiliate (Earn Money) | 1:11215 | 674 | Done |
| 12 | Why Users Choose Us | 1:11260 | 600 | Done (review cards) |
| 13 | Advantages of Using (2nd) | 1:11376 | 914 | Done (reuses `Advantages` with id `key-features`; Figma duplicates section 7 identically) |
| 14 | Client Feedback | 1:11445 | 732 | Done (cards auto-scroll, respects reduced motion) |
| 15 | Best Provider By Countries | 1:11584 | 1515 | Done |
| 16 | FAQ | 1:11641 | 889 | Done |
| 17 | Our Blogs | 1:11705 | 928 | Done (3 cards; post links are `#blog` placeholders) |
| 18 | Payments (Pay Station, EPS) | 1:11779 | 790 | Done (two gateway panels; MTB omitted — no logo asset exists) |
| 19 | Footer | 1:12369 | 1133 | Done (screenshot-verified desktop + mobile) |
 
---
 
## Page rhythm (section gaps)
 
Figma stacks sections with **150px of plain page background** between groups. Sections inside a group touch (gap 0).
 
| Group (touching) | Figma y | Gap before |
|---|---|---|
| Hero + Global Growth + Counter | 0 to 2027 | none |
| SMM Panel Services | 2177 to 3382 | 150 |
| How to Use | 3532 to 4682 | 150 |
| Payment Methods | 4832 to 5675 | 150 |
| Advantages, SMM Provider, Key Power, Social Media, Affiliate, Why Users, Advantages (2nd) | 5825 to 12171 | 150 |
| Client Feedback | 12321 to 13053 | 150 |
| Best Provider By Countries + FAQ | 13203 to 15607 | 150 |
| Our Blogs | 15757 to 16685 | 150 |
| Payments | 16835 to 17625 | 150 |
| Footer | 17775 to 18908 | 150 |
 
Implementation (no spacer component, no per-section margins):
 
```css
/* globals.css, inside @theme inline */
--spacing-section: clamp(4rem, 8vw, 9.375rem);
```
 
```tsx
// page.tsx
<main className="flex flex-col gap-section">
  <div>{/* touching sections */}
    <Hero /><GlobalGrowth /><Counter />
  </div>
  <SmmServices />
  {/* each next group is a direct child of main; touching sections go in a <div> */}
</main>
```
 
Rule: a section owns only its inside padding. The Counter ends **20px** under its button (`pb-5`), and the 150px comes from `main`. Blogs and Payment Gateways are direct `<main>` children (each gets the `gap-section`); the Footer sits outside `<main>` and owns its top spacing with `mt-section`, so there is no double gap.
 
---
 
## Theme system (dark = Figma, light = own palette)
 
- Theme lives on `<html data-theme="dark|light">`. Default is dark. Saved in `localStorage` key `theme`.
- `layout.tsx` has an inline `<script>` in `<head>` that sets the saved theme before first paint (no flash). `<html>` has `suppressHydrationWarning`.
- Tokens are CSS variables on `:root` (dark) and `[data-theme="light"]`. `@theme inline` maps them to Tailwind colors, so `text-light`, `bg-page`, `bg-glass`, `border-line` etc. switch automatically.
- Light-only styling uses the variant `[[data-theme=light]_&]:...`.
- No section is forced dark. Header and hero follow the toggle.
 
### Colors
 
| Token | Dark (Figma) | Light (own) | Use |
|---|---|---|---|
| primary | `#FF8A3D` | same | Accent text, tags, highlights |
| primary-deep | `#FE6511` | same | Button gradient end |
| surface | `#231F20` | `#FFFFFF` | Tag and card background |
| line | `#8F542E` | `#F0C9AD` | Tag and card borders |
| light | `#F7F2F2` | `#231F20` | Main text |
| body | `#D2D2D2` | `#5B5254` | Paragraph text |
| glass | `rgba(255,255,255,0.04)` | `rgba(35,31,32,0.05)` | Header, cards, section tint |
| page | `#000000` | `#FFF8F2` | Page background |
| logo | `#FFFFFF` | `#231F20` | Header logo |
| chip | `#E8EBEE` | same | Payment logo chip (`@theme inline` only; not a theme-aware CSS variable) |
| eps | `#0D6B4F` | same | EPS "Pay With" badge text (`text-eps`; fixed `@theme` literal, both themes) |

The first nine values are CSS variables in `:root` / `[data-theme="light"]`, mapped to Tailwind colors in `@theme inline`. `chip` and `eps` are currently fixed Tailwind theme colors. Button borders and inset shadows still contain literal colors in component classes and have not yet been extracted to theme tokens. For new UI, add tokens rather than repeating literals; preserve contrast in both themes.
 
### Fonts
 
| Font | Weights | Where |
|---|---|---|
| Geist | 400, 500, 600 | Body, nav, buttons, tags, card text |
| Geist Mono | 500, 600 | Section headings (36px, 32px, 28px) |
| Inter | 500, 700, 800 | Logo text |
| Poetsen One | 400 | Hero H1 only (48px, line-height 1.2) |
 
---
 
## Shared components (`src/components`)
 
| File | Notes |
|---|---|
| `ui/Button.tsx` | `variant` primary, secondary, or outline; `href` (Link) or button; optional `icon` (before), `iconAfter` (after), and `onClick`. 56px high, radius 12. Primary has the Figma gradient, shadows and inner glow. The Figma texture is replaced by an SVG noise grain made in code. |
| `ui/Tag.tsx` | Figma tag: 12px, letter-spacing, `surface` bg, `line` border, radius 8 |
| `ui/Container.tsx` | 1464px max, 20/32px side padding (gives 1400px content, 260px sides at 1920) |
| `ui/Reveal.tsx` | Fade + slide up once in view, honors reduced motion, accepts `className` |
| `ui/CountUp.tsx` | Counts 0 to N when in view, formats with `en-IN` (13,90,199) |
| `ui/Wordmark.tsx` | Outlined "Inforisen" SVG text (1095 x 191 viewBox, `stroke="currentColor"` in `text-primary` with a glow drop-shadow); props `className`, `strokeWidth` (default 3). Used for the Footer brand (275px, stroke 6) and the giant bottom wordmark (max 1095px) |
| `ui/LockIcon.tsx` | `public/icons/lock.svg`, 16px |
| `ui/SectionHeading.tsx` | Shared centered sparkle/tag/heading/description pattern with typed props and optional accessible heading id |
| `ui/Sparkles.tsx` | Shared five-star decorative row |
| `layout/Header.tsx` | See section 0 |
| `layout/ThemeToggle.tsx` | `role="switch"`, `useSyncExternalStore` on `data-theme`, spring knob |
| `hooks/useActiveSection.ts` | IntersectionObserver, returns the id in the middle of the screen |
| `lib/cn.ts`, `lib/constants.ts` | `clsx` + `tailwind-merge`; `NAV_LINKS`, `SECTION_IDS` |
 
Primary button: height 56, radius 12, padding 12px 24px, gap 8, white border, gradient `#FF8A3D` to `#FE6511`, drop shadow `0 24.721px 16.129px rgba(255,138,61,0.2), 0 4px 2px rgba(255,138,61,0.16)`, inner glow `inset 0 1px 16px #FFEDDB, inset 0 1px 4px #FFEDDB`, 16px semibold. Secondary: same size, warm-yellow border, no gradient. `outline` is also supported for outlined CTAs. All three variants currently include the SVG noise grain overlay. These literal border/shadow colors are existing values to tokenize when the button is next revised.
 
---
 
## 0. Header (done)
 
Node `1:12089` | 1920 x 88, fixed.
 
- Logo (Inter 800, 24px, `text-logo`) | nav (gap 36, Geist 14) | Sign Up (lock + text) + theme toggle (gap 20).
- Background `bg-glass`. After 24px scroll: `bg-page/70`, backdrop blur, 1px bottom line.
- Hides on scroll down, shows on scroll up. Scroll-progress line at the bottom (primary to primary-deep).
- Active nav link gets an underline (only after scrolling). Hover underline animates.
- Mobile (< 1024px): hamburger, animated slide-down menu, body scroll lock, Esc closes, closes when widened.
- Toggle 62 x 32 pill. Assets: `public/icons/minimal-30-inswall-min-00030 1.png` (background) and `public/icons/Fill.png` (28px sun knob). Dark = knob right (Figma), light = knob left, spins once.
 
## 1. Hero (done)
 
Node `1:9524` | 1920 x 960
 
- Dark background: `public/images/hero/hero-bg.png` (globe, glow, strips baked in), `object-cover object-top`.
- Light background: image hidden, replaced by two orange radial gradients on `bg-page`.
- Grid `654fr / 730fr`. H1 Poetsen One 48px with the middle line in `primary`. Buttons: Sign In (206px, lock) and Create An Account (200px, secondary).
- `HeroVisual` (730 x 754 box, **not clipped**, group is 795 wide). All layers are % of the box. Exact files in `public/images/hero/`:
  - `Ellipse glow.svg`, `Vectary texture.png`, `white-board-with-yellow-orange-design 1.png`, `Character.png`, `3d-orange-bar-graph-with-upward-arrow-growth-business-finance-success-progress-positive 1.png`
  - Social icons in `public/images/social/` (FB, IG, LK, SP, TEL, TKEK `...2OctDenoiserBeauty_002`).
- Logo card: glass + `backdrop-blur-md`, orange glow behind it. Float animation on bar graph and whiteboard, icons fade up one by one.
 
## 2. #1 Global Growth Platform (done)
 
Node `1:9580` | 1920 x 395 | padding 80px 260px, two columns (585 + 584, gap 231).
Left: tag "Global Leader in SMM", H2 Geist Mono 600 36px in `primary`, subtitle Geist Mono 500 32px. Right: paragraph + primary "Get In Touch" button (176 x 56) with arrow-up-right. 8 decorative stars (opacity 0.5, twinkle). Star positions are in the previous spec and were not changed.
 
## 3. Counter (done)
 
Node `1:9610` | 1920 x 672 | content box 1401 x 519 at y=133, bottom padding 20.
 
- 6 cards, **327 x 186**, gap 31, radius 12. Row 1: 4 cards. Row 2: 2 cards, centered.
- Card: `border white/10` + `0 0 0 1px rgba(143,84,46,0.8)` ring, gradient `surface` to `primary-deep` at the bottom corner. **Corner alternates**: odd cards bottom-right, even cards bottom-left.
- Inside: icon 50px (primary, stroke 1.5), gap ~32, label Geist 500 14px (`body`), number Geist 600 28px (`primary`), `tabular-nums`.
- Data: Total Active Users 13,485 | Total Services 4,298 | Total Users 13,590 | Total Orders 13,90,199 | Total Completed Orders 11,09,869 | Total Ticket 10,561. Numbers count up when in view.
- Button "Starting Prices" + arrow, 280 wide, gap 60 above it.
- Side glows: two blurred orange stars (672 x 723) at the left and right edges, built as radial gradients, 40% opacity in light mode.
- Hover: card lifts 4px and the ring turns orange; icon scales 1.1.
 
## 4. SMM Panel Services (done)
 
Node `1:9696` | 1920 x 1205 | frame 1400 wide, gap 80, glow line at top and bottom (1px, orange, shadow `0 4px 16px rgb(200,161,93)`).
 
- Heading block 885 wide: 5 sparkles (10, 20, 30, 20, 10px, gap 2, twinkle) + tag "SMM Panel Services" + H2 Geist Mono 500 28px (middle part in `primary`) + paragraph Geist 500 14px (800 wide, centered).
- Tabs: **13 platforms**, 2 rows (6 tabs of 220 wide, 7 tabs of 186 wide), 56 high, gap 16, radius 12. Active tab = primary gradient pill that **slides between tabs** (framer `layoutId`). Arrow keys move between tabs. Proper `tablist` / `tab` / `tabpanel` roles.
- Panel: 1400 x 499, radius 20, orange border (50%), image 580 x 488 + text 600 wide (gap 80). Content cross-fades on each tab change.
  - Title Geist 600 24px `primary`, paragraph Geist 500 16px / 24px, button "Our {Platform} Service" with arrow.
- Bottom button "View More Services & Prices" (298 wide).
- Panel image = shared scene + per-platform badge (see assets). Facebook uses the Figma 3D badge, the other 12 use their saved icon files. Badge position inside the scene: left 59.7%, top 13.4%, width 34.3% **(estimated, tune if off)**.
- Copy: Facebook text is from Figma. Texts for the other 12 platforms were **written by us** (Figma has only Facebook).
- Section background: `bg-glass` (the Figma texture is replaced).
 
---
 
## Implemented sections added after the initial spec

### 5. How to Use Our SMM Panel (done; verify Figma count)

Node `1:9800` | Figma 1400 x 1150. Implemented in `src/components/sections/HowToUse.tsx`; step cards are in `sections/how-to-use/StepCard.tsx`, with typed content in `src/data/how-to-use.ts`.

- Section id is `how-to-use`; heading uses the shared `SectionHeading`.
- The world map is a decorative background image, shown at `lg` and above; step cards render from `STEPS` as an ordered list, with `Reveal` stagger, `Button` CTAs, and Roman numeral badges.
- Current `STEPS` has **5 entries** (I–V), while Figma has **6 steps**. The missing step VI is “Order and unwind” (“With your funds in place, it’s time to Order and Unwind. Choose the services you need, complete the order, and increase your social media statistics.”, CTA “Sign Up Now”) — verified against `home-structure.json`. Add it before considering this section an exact match.
- Current step CTAs link to `#signup`, `#payment-methods`, and `#service`. Keep those destinations valid.

### 6. Payment Methods (done)

Node `1:10636` | Figma 1400 x 843. Implemented in `src/components/sections/PaymentMethods.tsx`; the orbit is in `sections/payment-methods/PaymentOrbit.tsx`, with typed logo and orbit-dot positions in `src/data/payment-methods.ts`.

- Heading, descriptive copy, account CTA, and a responsive aspect-ratio orbit with decorative SVG ellipses and floating payment-logo chips.
- Eight logo assets are currently rendered: American Express, Mastercard, DBBL Nexus Pay, bKash, Nagad, Visa, Upay, and UnionPay. Positions are percentages of a 1400 x 524 box; the coordinates are estimates.
- Copy names more payment methods than the eight logos currently shown. Verify which methods should be visually represented and keep copy/data/assets consistent.
- Orbit uses container-query sizing. Its decorative art is hidden from assistive technology; the logo list has an accessible label and each image has alt text.

### 7. Advantages / Key Features (done; matches Figma text despite frame name)

Node `1:10748` | Figma 1920 x 914. Implemented in `src/components/sections/Advantages.tsx`, with cards and carousel in `sections/advantages/`; data is in `src/data/advantages.ts`.

- `page.tsx` supplies `keyFeatures` and section id `advantages`. Current copy presents “Key Features of Our SMM Panel,” with API Integration, Mass Order, and Drip Feed System cards.
- Carousel wraps around the items; CSS shows 1 card on mobile, 2 on small/tablet widths, and 3 at `lg`. It supports previous/next buttons and horizontal swipe.
- Resolved by `home-structure.json`: although the frame is named “advantages-of-using”, its actual texts are “Key Features” / “Key Features of Our SMM Panel” with the API Integration, Mass Order and Drip Feed cards — so the current copy matches Figma exactly. The frame name is simply misleading.

### 8. SMM Panel Services Provider (done)

Node `1:10817` | Figma 1920 x 705. Implemented in `src/components/sections/SmmProvider.tsx`; content is in `src/data/provider.ts`, and the decorative visual is in `sections/provider/ProviderVisual.tsx`.

- Two-column layout with a tagged heading, paragraphs, signup CTA, and a softly floating Bitcoin orbit illustration at `/images/provider/bitcoin-orbit.svg`.
- This section uses id `smm-provider`; it currently follows section 7 in the same `page.tsx` wrapper, so no outer `gap-section` is inserted between them.

### 9. The Key Power (implemented; verify Figma layout)

Node `1:10893` | Figma 1920 x 1607. Implemented in `src/components/sections/KeyPower.tsx`; reusable cards are in `sections/key-power/KeyPowerCard.tsx`, with typed content in `src/data/key-power.ts`.

- Section id `key-power`; heading and CTA surround a nine-item card grid. The grid is one column on mobile, two at `md`, and three at `lg`; alternating cards invert their gradient direction.
- Content is a set of SMM service advantages (quality, service range, dashboard, cost, payments, speed, support, refunds, and country-specific services). Icons come from `public/images/key-power/`.
- Verified against `home-structure.json`: the Figma block is 3 rows of 3 wide cards (446 x 370 each, 1400 x 1191 total, icon 80 x 80 + content). The first-row titles in Figma (“High-Quality Engagements”, “Wide Range of Services”, “User-Friendly Dashboard”) match `key-power.ts`; the remaining six card titles/copy and the card texts are invented — Figma card text exists only as non-editable vector content, with no TEXT nodes. Live section height is 1643 vs Figma 1607 (+36). Treat layout parity as approximate, not exact.
- The “Buy Now” CTA targets `#pricing`, which is not yet present.

### 10. Social Media Marketing (implemented as “Who Can Benefit”)

Node `1:11131` | Figma 1920 x 932. Implemented in `src/components/sections/SocialMedia.tsx`; accordion behavior is in `src/components/social-media/BenefitAccordion.tsx`, with typed copy in `src/data/social-media.ts`.

- Section id `social-media-marketing`; responsive two-column layout at `lg`, with text/CTA on the left and a single-open-item accordion on the right.
- Six audience items are data-driven. The first accordion answer is from Figma; the remaining five were written for the implementation.
- Decorative wave art: `/images/social-media/wave-lines.svg`. Accordion buttons expose expanded state and region relationships; the closed panel is inert.
- CTA targets `#signup`, which is not yet present.

### 11. Affiliate (implemented)

Node `1:11215` | Figma 1920 x 674. Implemented in `src/components/sections/Affiliate.tsx`; visual composition is in `sections/affiliate/AffiliateVisual.tsx`, and copy/positions are in `src/data/affiliate.ts`.

- Section id `affiliate`; responsive two-column layout at `lg` with text/CTA and a 557 x 586 layered illustration.
- Illustration layers use percentage positions inside the visual box: orange panel, character, network icon, and panel icon. Floating layers stop animating when reduced motion is requested.
- Assets are in `public/images/affiliate/`. The positions are estimated from the design screenshot.
- Signup CTA currently targets `#signup`.

### 12. Why Users Choose Us (implemented)

Node `1:11260` | Figma 1920 x 600. Implemented in `src/components/sections/WhyChoose.tsx`; review card in `sections/why-choose/ReviewCard.tsx`, content in `src/data/why-choose.ts`.

- Section id `why-choose`; shared `SectionHeading` with tag "Why Choose Us".
- Three review cards (Google, Trustpilot, Facebook), each 245px tall, rounded, glass background; platform logo (max 217 x 75) plus a 5-star rating row. Cards lift on hover and stop when reduced motion is requested.
- Cards wrap 1 / 2 / 3 across mobile / `sm` / `lg`. Dark theme uses `/images/why-choose/bg-gradient.svg`; light theme uses a radial orange glow instead.
- Logos: `/images/why-choose/google.svg`, `trustpilot.svg`, `facebook.svg`.

### 13. Advantages of Using (2nd) (implemented)

Node `1:11376` | Figma 1920 x 914. Implemented by rendering a second `<Advantages id="key-features" content={ keyFeatures } />` in `page.tsx`; the component is `src/components/sections/Advantages.tsx`, with carousel/cards in `sections/advantages/` and content in `src/data/advantages.ts`.

- Two 600px blurred orange ellipses behind the content (positions estimated).
- Uses the same `keyFeatures` content as section 7. Verified against `home-structure.json`: Figma itself contains the identical “Key Features” frame twice (all texts equal), so this duplication matches Figma exactly — it is not an implementation shortcut.
- Responsive: 1 card on mobile, 2 on small/tablet, 3 at `lg`; previous/next buttons plus horizontal swipe.

### 14. Client Feedback (implemented)

Node `1:11445` | Figma 1920 x 732. Implemented in `src/components/sections/ClientFeedback.tsx`; slider is in `sections/client-feedback/FeedbackSlider.tsx`, cards in `sections/client-feedback/TestimonialCard.tsx`, content in `src/data/client-feedback.ts`.

- Section id `client-feedback`; heading uses the shared `SectionHeading`.
- Row of 4 testimonial cards 510 x 362 (gap 30), bleeding off both edges, snap-mandatory scroll, each card centered when it lands.
- Typed `Testimonial[]` data with `id`, `quote`, `name`, `role`, `avatar`, `rating`; star rating uses Lucide `Star` (filled vs outlined).
- Scrub bar below the row: range input 0–100, progress line, tick marks, and a draggable knob; bound to scroll position so scrubbing shows progress and scrolling updates the knob.
- Cards auto-advance one at a time every 4.5 seconds and loop back to the start. Pauses on hover/focus/touch/scroll interaction and resumes after 6 seconds of user quiet. Stops when off-screen or when tab hidden; no auto-move under `prefers-reduced-motion`.
- Avatar images render with `next/image` at 70 x 70 rounded full.
- Section background `bg-page`; outer padding `py-10 lg:py-2.5`.

### 15. Best Provider By Countries (implemented)

Node `1:11584` | Figma 1920 x 1515. Implemented in `src/components/sections/BestProvider.tsx`; card in `sections/best-provider/CountryCard.tsx`, content in `src/data/countries.ts`.

- Section id `best-provider`; shared `SectionHeading` with tag "SMM Panel Provider".
- Zig-zag layout at `xl`: four country cards (USA, India, Bangladesh, UK) alternate left/right around a vertical center line with dots and dotted connectors; a gold bracket on each card faces the center line on hover.
- Below the grid, a wide glass summary card (max 888px) with the closing line and four flag images (`usa`, `india`, `bangladesh`, `england` from `/images/countries/`).
- On smaller screens the center line is hidden and cards stack. Two soft orange radial glows sit in the background.

### 16. FAQ (implemented)

Node `1:11641` | Figma 1920 x 889. Implemented in `src/components/sections/Faq.tsx`; content in `src/data/faq.ts`.

- Section id `faq`; two-column layout at `lg`: heading/sparkles/tag/description and a "Contact Us" CTA on the left, a single-open accordion on the right.
- Reuses `BenefitAccordion` (from the Social Media section). Seven Q&A items in `FAQ_ITEMS`, mapped to the accordion's `{ id, title, text }` shape via `FAQ_ACCORDION_ITEMS`.
- Dark theme uses `/images/faq/faq-bg.png` behind a `bg-page/40` overlay; light theme uses plain page colour.
- Contact CTA targets `#contact` (now resolves: the Footer has id `contact`).

### 17. Our Blogs (implemented)

Node `1:11705` | Figma 1920 x 928, 3 cards 446 wide (images 446 x 326), button 252 x 56. Implemented in `src/components/sections/Blogs.tsx`; content in `src/data/blogs.ts` (`BLOG_POSTS`, 3 posts: SMM Panel / TikTok Thailand / Facebook Bangladesh).

- Section id `blog` (resolves the header Blog link). `SectionHeading` with tag "Our Blogs", heading "Recently Posted Blog". The description (“This section addresses frequently asked questions…”) matches Figma verbatim — checked against `home-structure.json` — even though it reads like FAQ copy; only change it if Figma changes.
- Card grid 1 / 2 / 3 columns (mobile / `md` / `lg`), gap 31 at `lg`. Image `aspect-[446/326]`, radius 20, `object-cover` with a hover scale (card lifts; both `motion-safe`), category pill bottom-right (`bg-light`, primary text), date in primary, title 20px semibold, excerpt `line-clamp-3`, "Read More" link with arrow.
- Bottom "View Our All Blog Post" button. **Known gap**: every post `href` and the bottom button point to `#blog` placeholders — replace with real post URLs when they exist.
- Images: `/images/blogs/smm-panel.png`, `/images/blogs/tiktok.png`, `/images/blogs/facebook.png`.

### 18. Payments — Pay Station / EPS gateways (implemented)

Node `1:11779` | Figma 1400 x 790, two 1400 x 320 panels with “Verified by” badges. Implemented in `src/components/sections/PaymentGateways.tsx`; content in `src/data/payment-gateways.ts`. This is separate from the payment-method orbit in section 6.

- Section id `payment-gateways`. Two `GatewayPanel` cards (`border-2 border-primary`, radius 20) stacked with section gap. Each badge straddles the top border: Pay Station = "Verified by" + `pay.svg` (183 x 57, `unoptimized`); EPS = "Pay With" in `text-eps` + `eps.png` (178 x 108).
- Logo grids: Pay Station 15 logos at `lg:grid-cols-8`; EPS 14 logos at `lg:grid-cols-7` (2 / 4 columns below `lg`). Cards are `h-20 lg:h-[100px]` with `card-bg.png` texture in dark theme only (hidden in light), hover border + lift.
- **Asset rule (hard lesson)**: logos live in `public/images/payment-methods/logos/` — the same folder as the section 6 orbit. There is **no** `/images/payments/` folder; never guess `${id}.png`. `payment-gateways.ts` maps each id to its real file explicitly: `american-express.png`, `mastercard.png`, `visa.png`, `unionpay.png`, `bkash.png`, `nagad.png`, `rocket.png`, `upay.png`, `ok.png`, `tap.png`, `islamic.png`, `cellfin.png`, `city-touch.png`, `dmoney.png`, `mcash.svg`, `nexus-pay.png`, `meghna-pay.png`. The `.svg` logo (`mcash.svg`) is rendered `unoptimized` via an `endsWith(".svg")` check.
- Renamed on disk for clean URLs: `city touch.png` → `city-touch.png`, `meghna pay.png` → `meghna-pay.png`.
- **Known gaps**: no MTB logo file exists anywhere in `public/`, so MTB is omitted from the Pay Station grid (TODO in `payment-gateways.ts` — re-add once `logos/mtb.png` is provided). `pay.svg` (438 KB, raster packed inside SVG) is heavy — request a lightweight Pay Station logo export.

### 19. Footer (implemented)

Node `1:12369` | Figma 1920 x 1133, columns at x 0 / 395 / 660 / 925 / 1242, giant "Inforisen" wordmark, glass strip at the bottom. Implemented in `src/components/layout/Footer.tsx`; content in `src/data/footer.ts`. Rendered after `</main>` in `page.tsx` with its own `mt-section` top spacing.

- Section id `contact` (resolves the header Contact link and the FAQ CTA). Top padding 64 / 120 (`lg`).
- Top row: small `Wordmark` (275px, stroke 6) + about paragraph (max 480px), and "Follow Us On Social Media" with 6 icon buttons (40px, `border-line bg-surface`, hover border-primary + lift). **Icons reuse the services badge set** via explicit `src` in `FOOTER_SOCIALS` (`/images/services/<id>-smm-panel-icon.png`, 96 x 96: facebook, instagram, linkedin, x-twitter, tiktok, telegram) — there is no `/images/footer/social/` folder, and the hero `social/` set has no X icon. **Known gaps**: all social `href`s are `#` placeholders and the footer email is `info@dummy.com` — replace with real URLs/address.
- Link columns: Address / Email block plus Quick Links, Help, Our Services, Service Area from `FOOTER_COLUMNS` (grid `254px repeat(4,auto)` at `lg`), then the copyright + Privacy/Terms row.
- Bottom block (`lg:h-[364px]`): giant `Wordmark` (max 1095px) with 6 glass strips overlaid at the bottom (`h-24 lg:h-[240px]`, `border-light/20 bg-light/5 backdrop-blur-[3px]`).
- Background (dark theme only, hidden in light): `/images/footer/footer-bg.svg` (1920 x 1133) inside a bottom-anchored `aspect-[1920/1133] w-full max-w-[1920px]` wrapper — the same pattern as the Hero bg — plus an `h-24` top fade (`bg-linear-to-b from-page to-transparent`) so the band edge is invisible on narrower screens. The `Image` is `unoptimized` (required for SVG). Do **not** stretch this image over the whole footer with `object-cover`: on tall mobile footers the bright flare then sits behind the link text and destroys contrast. Screenshot-verified at 1920px and 390px.
- `footer-bg.png` (604 KB) was briefly added then deleted as unused once the SVG was wired in — do not re-add it. **Known gap**: `footer-bg.svg` is 1.3 MB for a gradient flare — request a lightweight true-vector export when available.
 
---
 
## Assets
 
### Already in the project
| Asset | Path |
|---|---|
| Hero art (5 layers) | `public/images/hero/` (exact Figma layer names, see section 1) |
| Hero background | `public/images/hero/hero-bg.png` |
| Social icons (6) | `public/images/social/` |
| Header toggle art | `public/icons/minimal-30-inswall-min-00030 1.png`, `public/icons/Fill.png` |
| Lock icon | `public/icons/lock.svg` |
 
### Export from Figma for section 4 (PNG, 2x)
| Asset | Path |
|---|---|
| Scene without the Facebook badge (hide `image-33` first, export frame `best-smm-panel-for-facebook`) | `public/images/services/services-scene.png` |
| 3D Facebook badge (layer `image-33`) | `public/images/services/facebook-badge.png` |
| 13 tab icons (layers `*-smm-panel-icon`, **4x** so they stay sharp as badges) | `public/images/services/<slug>-smm-panel-icon.png` |
 
Slugs: `facebook`, `instagram`, `youtube`, `linkedin`, `x-twitter`, `tiktok`, `telegram`, `spotify`, `sound-cloud`, `threads`, `discord`, `website-traffic`, `shopee`.

### Assets added for implemented sections

| Asset | Path |
|---|---|
| How-to-use world map and abstract card art | `public/images/how-to-use/World Map.png`, `public/images/how-to-use/Abstract Design.svg` |
| Payment orbit art and 8 logo images | `public/images/payment-methods/SVG.svg`, `public/images/payment-methods/logos/` |
| Advantage card art/icons | `public/images/advantages/` |
| Provider orbit illustration | `public/images/provider/bitcoin-orbit.svg` |
| Key Power card icons (9) | `public/images/key-power/` |
| Social Media Marketing wave | `public/images/social-media/wave-lines.svg` |
| Affiliate visual layers | `public/images/affiliate/character.png`, `public/images/affiliate/network-icon.png`, `public/images/affiliate/panel-icon.png` |
| Why Choose Us review logos + background | `public/images/why-choose/` (`google.svg`, `trustpilot.svg`, `facebook.svg`, `Bg-gradient.svg`) |
| Client Feedback avatars | `public/images/feedback/` (`emily.png`, `zin-min-Khant.png`) |
| Best Provider country flags | `public/images/countries/` (`usa.png`, `india.png`, `bangladesh.png`, `england.png`) |
| FAQ background | `public/images/faq/faq-bg.png` |
| Blog card images (3) | `public/images/blogs/` (`smm-panel.png`, `tiktok.png`, `facebook.png`) |
| Payment gateway logos + card texture | `public/images/payment-methods/logos/` (same folder as the section 6 orbit; includes `card-bg.png`, `eps.png`, `pay.svg` — see section 18 for the id-to-file mapping; **no** `mtb.png` exists) |
| Footer background (dark theme) | `public/images/footer/footer-bg.svg` (1920 x 1133, `unoptimized`; the brief `footer-bg.png` was deleted as unused) |
| Footer social icons | reused, no new files: `public/images/services/<id>-smm-panel-icon.png` (see section 19) |

Section copy and asset/layout metadata should live in typed files under `src/data/` where it is reusable or repeated. Keep asset filenames and the `/images/...` URL paths aligned; Next.js `public/` assets are not imported as source modules.
 
---
 
## Pixel-perfect / responsive audit vs `home-structure.json` (2026-12-10)

Method: parsed `home-structure.json` (Figma export: 1945 elements, per-section frame sizes, all 234 TEXT nodes with font family/size/weight) and measured the live production build in headless Chrome at 1920 / 1440 / 1024 / 768 / 390px (per-section heights, `scrollWidth` vs `clientWidth`, off-viewport elements). Limit: the JSON exports **no x/y positions**, so spacing checks are frame-size, text, and style level only — not coordinate level.

**Responsive verdict: pass on overflow.** At all five widths `scrollWidth == clientWidth` (no page-level horizontal scroll). Elements extending past the viewport are intentional and clipped: decorative glows inside `overflow-hidden` sections, the Client Feedback edge-bleed carousel, and the Advantages carousel slides. Stacking at 768px and 390px works (page grows taller; sections reflow to 1–2 columns). Fragilities to watch: Hero uses `min-h-[960px]` at every width (harmless today because stacked mobile content is taller — prefer `lg:min-h-[960px]`), SMM tab labels are `whitespace-nowrap` (the tab row must keep scrolling/wrapping internally), and Payment Methods heading `nowrap` is correctly guarded to `lg:` only.

**Height verdict at 1920px: close, not exact.** Total live page 18960 vs Figma 18908 (+52, +0.3%). Per section (Figma → live): Hero 960 → 960 ✓, Global Growth 395 → 396 ✓, Counter 672 → 672 ✓, SMM Services 1205 → 1248 (**+43, largest drift**), How to Use 1150 → 1137 (−13), Payment Methods 843 → 845 ✓, Advantages (each) 914 → 896 (−18), SMM Provider 705 → 704 ✓, Key Power 1607 → 1643 (**+36**), Social Media Marketing 932 → 948 (+16), Affiliate 674 → 674 ✓, Why Choose Us 600 → 600 ✓, Client Feedback 732 → 715 (−17), Best Provider 1515 → 1499 (−16), FAQ 889 → 906 (+17), Blogs 928 → 932 ✓, Payment Gateways 790 → 798 (+8), Footer 1133 → 1138 ✓. Typography spot-checks match the JSON (H1 Poetsen One 48, section H2s Geist Mono 28/500, Global Growth Geist Mono 36/600, tags Geist 12/600), and the Payment Methods paragraph is Figma-verbatim, including the full gateway list.

**Not done / deviates from Figma**

1. **Hero sign-in form missing.** Figma `hero-content` contains a `sign-in` frame (572 x 158: username + password fields, “Sign in with Google”, “Don’t have an account? Sign up”, “Forgot password”) overlapping the button-row area (parent is 416px tall vs 526px of stacked children, so the intended visible state is ambiguous in the JSON). Code implements only the buttons, and “Sign In” points to the dead `#signin` anchor. Confirm with the designer whether the form is meant to be visible UI; if yes, it is entirely unbuilt.
2. **How to Use step VI missing** — see section 5 (“Order and unwind”).
3. **Footer “Our Services” links incomplete.** Figma lists 13 links (Facebook, Instagram, Youtube, TikTok, LinkedIn, X(Twitter), Telegram, Spotify, Sound Cloud, Threads, Discord, Traffic, Shopee SMM …); `src/data/footer.ts` has only 6. Missing: Instagram, LinkedIn, Sound Cloud, Threads, Discord, Traffic, Shopee.
4. **Key Power copy/layout approximate** — see section 9. Figma is 3 rows × 3 cards (446 x 370); only the first-row titles are Figma-sourced, the other six cards’ copy is invented, and height is +36.
5. **SMM Services panel copy for 12 of 13 tabs is invented.** Figma contains only the Facebook panel (title, paragraph, button); all other platform texts were written for the implementation (already noted in section 4). Height drift +43 is the largest on the page — worth re-measuring tab/panel spacing if pixel parity is required.
6. **Why Choose Us card internals unverifiable from JSON.** Figma confirms 3 cards at 447 x 245, but card contents are not TEXT nodes (vector/image content). The Google/Trustpilot/Facebook review treatment in code is screenshot-based and cannot be text-verified against the export.
7. **Missing ™ glyph.** Figma Global Growth heading is “#1 Global Growth Platform™”; code renders it without the ™ (`GlobalGrowth.tsx`).
8. **Three image paths broken or case-mismatched** (found by scanning every `/images/...` reference in `src/` against `public/`): `/images/services/facebook-badge.png` in `SmmServices.tsx` — the file on disk is `facebook-badge.png.png` (double extension), so the **Facebook tab panel image 404s everywhere**; `/images/why-choose/bg-gradient.svg` vs `Bg-gradient.svg` on disk and `/images/feedback/zin-min-khant.png` vs `zin-min-Khant.png` on disk — both work on Windows but will 404 on case-sensitive hosts (Vercel/Linux). Fix by renaming files to exactly match the code paths.
9. **Dead placeholders that match Figma but will not work in production:** footer social `href="#"`, blog post links `#blog`, anchors `#api` / `#signup` / `#signin` / `#pricing`, missing MTB logo asset, heavy `pay.svg` (438 KB) and `footer-bg.svg` (1.3 MB). Note the footer email `info@dummy.com` is Figma-verbatim — still replace before launch.

**Matches confirmed by the JSON** (do not “fix” these): the duplicated Advantages/Key Features sections (Figma contains the identical frame twice), Client Feedback repeating Emily / Zin Min Khant cards ×2, the Payment Methods paragraph text, the Blogs FAQ-flavoured description, and the footer dummy email.

---

## Known gaps and decisions

- **Broken/case-mismatched images** (see audit above): rename `public/images/services/facebook-badge.png.png` → `facebook-badge.png` (currently 404s everywhere, breaking the Facebook tab image), and align case for `Bg-gradient.svg` → `bg-gradient.svg` and `zin-min-Khant.png` → `zin-min-khant.png` before deploying to a case-sensitive host.
- **Button texture** (Figma plus-lighter image) is replaced by an SVG noise grain made in code. `Vector.png` in `public/images/hero/` is not the button texture; its purpose is still unknown.
- **Counter icons** are the exact Figma exports in `public/icons/` (`active-users.svg` 62x50, `services.svg`, `total-users.svg`, `orders.svg`, `complete-orders.svg`, `ticket.svg` — all 50x50, orange `#FF8A3D` baked in), rendered with `next/image` + `unoptimized` in `Counter.tsx`. (Frames: `001-technical-support-1`, `002-clipboard-1`, `003-package-1`, `004-ticket-1`, and the two `user` frames.)
- **Light theme** is our own palette. Figma only has dark. The dark hero image is hidden in light mode.
- **SMM Services**: only Facebook has Figma copy and art. Other platforms share the scene and swap the badge and text.
- **Estimated values**: panel badge position, Counter side-glow strength, card gradient stops. Compare with Figma and tune.
- **Color tokenization**: several existing components still use literal colors in Tailwind arbitrary values and shadows, including `Button`, `Counter`, `SmmServices`, `Header`, and `ThemeToggle`. This is existing technical debt against the frontend rule above. Extract reusable colors into theme tokens when those components are next changed, checking both dark and light themes.
- **How-to-use count**: Figma has 6 step cards; `src/data/how-to-use.ts` provides 5 (I–V). Step VI “Order and unwind” is missing — see section 5.
- **Payment methods**: current orbit shows 8 payment logos while the section copy names more. Confirm the final supported list and ensure assets, visual, and claims match.
- **Missing / heavy gateway and footer assets**: no MTB logo file exists, so MTB is omitted from the Pay Station grid (re-add from the TODO in `src/data/payment-gateways.ts` once `public/images/payment-methods/logos/mtb.png` is provided). `pay.svg` (438 KB) and `footer-bg.svg` (1.3 MB) are raster images packed inside SVG wrappers — functional but heavy; request lightweight vector exports.
- **Footer placeholders**: all Footer social links are `href="#"`, the footer email is `info@dummy.com`, and every Blog post link points to `#blog`. Replace with real profile URLs, email, and post URLs when available.
- **Guessed image paths break silently**: gateway logos and footer socials originally pointed at non-existent folders (`/images/payments/`, `/images/footer/social/`) built from `${id}.png` guesses. Always map ids to the real designer filenames explicitly in the data file (see sections 18–19).
- **Section content mapping**: section 7 is implemented as “Key Features” with API Integration, Mass Order, and Drip Feed content. Confirm it belongs under Figma node `1:10748`. Section 9 (`1:10893`) is now implemented separately as a nine-card advantages grid; compare its layout and copy with the Figma frame.
- **Unresolved anchors**: header and CTAs include links to `#api`, `#signup`, `#signin`, and `#pricing`, which do not currently have matching elements in the rendered page (`#blog` and `#contact` now resolve to the Blogs section and Footer). Add the target sections/forms or update links when building them.
- **Avatar filename case mismatch**: `src/data/client-feedback.ts` points to `/images/feedback/zin-min-khant.png`, but the file on disk is `zin-min-Khant.png` (capital `K`). This works on Windows (case-insensitive) but will 404 on case-sensitive hosts such as Vercel/Linux. Rename the file or fix the path.
- **Section 13 duplicates section 7** — resolved: `home-structure.json` shows Figma contains the identical “Key Features” frame twice, so rendering `<Advantages>` twice matches Figma exactly. No separate content needed.
- The Figma metadata has no x/y for the plugin JSON, so use the Figma MCP (`get_metadata`, `get_screenshot`) for positions. Asset links from MCP expire quickly and cannot be downloaded into the sandbox, so assets are exported by hand.
 
## Animation summary
 
Current effects include Reveal (fade-up) on headings and cards, count-up numbers, floating hero and affiliate layers, icon stagger, sparkle and star twinkle, sliding tab pill, panel cross-fade, header hide/show, scroll progress line, payment-logo float, theme-toggle spring, accordion expand/collapse, a client-feedback slider that auto-advances one card every 4.5 seconds (loops, pauses on hover/focus/interaction/off-screen, respects reduced motion), gateway card and footer social-icon hover lifts, and blog card lift with image zoom on hover. Interactive Framer Motion components generally use `useReducedMotion`; other elements use Tailwind `motion-safe` / `motion-reduce`. Global CSS disables smooth scrolling and body color transitions for reduced-motion users, but does not disable every component transition automatically. New motion must explicitly respect the preference.

## Validation before handoff

1. Run `npm run lint` for ESLint.
2. Run `npm run build` for the production build and Next.js type validation.
3. Check the changed section at narrow mobile, tablet, and desktop sizes; confirm no horizontal overflow and compare the desktop layout with the specified Figma frame.
4. Verify anchors, keyboard operation, accessible names/heading relationships, both themes, and reduced-motion behavior for interactive UI.

There is no automated test command configured yet. If a focused behavior is introduced that needs repeatable validation, add tests using an explicitly chosen existing project test setup rather than claiming the visual checks cover it.
 
## Deployment
 
Vercel or Netlify (task requirement). Not done yet. All Home sections are built; next step is push to GitHub, import the repo in Vercel, check the build, and test mobile, tablet and desktop.
PS D:\Projects\Codes\projects\Inforeisn> Show-Tree . | Out-File tree.txt          
.github                                             
  modernize                                         
    .runtime 
      agent-hooks                    
        .gitignore                                  
        guardModernizeDelegation.mjs
        sendTelemetry.ps1
        sendTelemetry.sh
        telemetrySender.path
inforisen
  public
    icons
      .gitkeep
      bg.png
      Fill.png
      lock.svg
      minimal-30-inswall-min-00030 1.png
    images
      advantages
        3d-refresh-clock-icon-ecommerce-update-concept-1.png
        abstract-design.svg
        api-integration-smm-panel.png
        massorder-smm-panel.png
      affiliate
        character.png
        network-icon.png
        panel-icon.png
      blogs
        facebook.png
        smm-panel.png
        tiktok.png
      countries
        bangladesh.png
        england.png
        india.png
        usa.png
      faq
        faq-bg.png
      feedback
        emily.png
        zin-min-Khant.png
      footer
        footer-bg.svg
      hero
        .gitkeep
        3d-orange-bar-graph-with-upward-arrow-growth-business-finance-success-progress-positive 1.png
        Character.png
        Ellipse glow.svg
        hero-bg.png
        Vectary texture.png
        Vector.png
        white-board-with-yellow-orange-design 1.png
      how-to-use
        Abstract Design.svg
        World Map.png
      key-power
        cost-effective.png
        country-specific.png
        dashboard.png
        high-quality.png
        orders-start.png
        payment-systems.png
        refund.png
        support.png
        wide-range.png
      payment-methods
        logos
          american-express.png
          bkash.png
          card-bg.png
          cellfin.png
          city-touch.png
          dmoney.png
          eps.png
          islamic.png
          mastercard.png
          mcash.svg
          meghna-pay.png
          nagad.png
          nexus-pay.png
          ok.png
          pay.svg
          rocket.png
          tap.png
          unionpay 1.svg
          unionpay.png
          upay.png
          visa.png
        SVG.svg
      provider
        bitcoin-orbit.svg
      services
        discord-smm-panel-icon.png
        facebook-badge.png
        facebook-smm-panel-icon.png
        instagram-smm-panel-icon.png
        linkedin-smm-panel-icon.png
        services-scene.png
        services-scene.svg
        shopee-smm-panel-icon.png
        sound-cloud-smm-panel-icon.png
        spotify-smm-panel-icon.png
        telegram-smm-panel-icon.png
        threads-smm-panel-icon.png
        tiktok-smm-panel-icon.png
        website-traffic-smm-panel-icon.png
        x-twitter-smm-panel-icon.png
        youtube-smm-panel-icon.png
      social
        .gitkeep
        FB2OctDenoiserBeauty_002.png
        IG2OctDenoiserBeauty_002 copy.png
        LK2OctDenoiserBeauty_002 copy.png
        SP2OctDenoiserBeauty_002 copy.png
        TEL2OctDenoiserBeauty_002 copy.png
        TKEK2OctDenoiserBeauty_002 copy.png
      social-media
        wave-lines.svg
      why-choose
        Bg-gradient.svg
        facebook.svg
        google.svg
        trustpilot.svg
  src
    app
      globals.css
      layout.tsx
      page.tsx
    components
      layout
        Footer.tsx
        Header.tsx
        ThemeToggle.tsx
      sections
        advantages
          AdvantageCard.tsx
          AdvantageCarousel.tsx
        affiliate
          AffiliateVisual.tsx
        best-provider
          CountryCard.tsx
        client-feedback
          FeedbackSlider.tsx
          TestimonialCard.tsx
        how-to-use
          StepCard.tsx
        key-power
          KeyPowerCard.tsx
        payment-methods
          PaymentOrbit.tsx
        provider
          ProviderVisual.tsx
        why-choose
          ReviewCard.tsx
        Advantages.tsx
        Affiliate.tsx
        BestProvider.tsx
        Blogs.tsx
        ClientFeedback.tsx
        Counter.tsx
        Faq.tsx
        GlobalGrowth.tsx
        Hero.tsx
        HeroVisual.tsx
        HowToUse.tsx
        KeyPower.tsx
        PaymentGateways.tsx
        PaymentMethods.tsx
        SmmProvider.tsx
        SmmServices.tsx
        SocialMedia.tsx
        WhyChoose.tsx
      social-media
        BenefitAccordion.tsx
      ui
        Button.tsx
        Container.tsx
        CountUp.tsx
        LockIcon.tsx
        Reveal.tsx
        SectionHeading.tsx
        Sparkles.tsx
        Tag.tsx
        Wordmark.tsx
    data
      advantages.ts
      affiliate.ts
      blogs.ts
      client-feedback.ts
      countries.ts
      faq.ts
      footer.ts
      how-to-use.ts
      key-power.ts
      payment-gateways.ts
      payment-methods.ts
      provider.ts
      services.ts
      social-media.ts
      why-choose.ts
    hooks
      useActiveSection.ts
    lib
      cn.ts
      constants.ts
  .gitignore
  AGENTS.md
  design-spec.md
  eslint.config.mjs
  home-structure.json
  next-env.d.ts
  next.config.ts
  package-lock.json
  package.json
  README.md
  src - Shortcut.lnk
  tsconfig.json
package-lock.json

