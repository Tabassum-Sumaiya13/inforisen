export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#service" },
  { label: "API", href: "#api" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blog" },
] as const;

/** section ids that the header watches while scrolling (no # sign) */
export const SECTION_IDS: string[] = NAV_LINKS.map((l) => l.href.slice(1));
