// src/data/footer.ts
export type FooterLink = { label: string; href: string };
export type FooterColumn = { id: string; title: string; links: FooterLink[] };

export const FOOTER_ABOUT =
  "We are the World's best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.";

export const FOOTER_CONTACT = {
  address: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
  email: "info@dummy.com",
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "quick-links",
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#service" },
      { label: "Sign Up", href: "#signup" },
    ],
  },
  {
    id: "help",
    title: "Help",
    links: [
      { label: "API", href: "#api" },
      { label: "Payment Method", href: "#payment-methods" },
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Video", href: "#how-to-use" },
    ],
  },
  {
    id: "services",
    title: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "#service" },
      { label: "Youtube SMM Channel", href: "#service" },
      { label: "TikTok SMM Channel", href: "#service" },
      { label: "X(Twitter) SMM Channel", href: "#service" },
      { label: "Telegram SMM Channel", href: "#service" },
      { label: "Spotify SMM Channel", href: "#service" },
    ],
  },
  {
    id: "service-area",
    title: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "#best-provider" },
      { label: "SMM Panel UK", href: "#best-provider" },
      { label: "SMM Panel India", href: "#best-provider" },
      { label: "SMM Panel Indonesia", href: "#best-provider" },
      { label: "SMM Panel Thailand", href: "#best-provider" },
      { label: "SMM Panel Pakistan", href: "#best-provider" },
    ],
  },
];

// src is the real file in public/images/services/ (the matching round
// badge set, same files the Services section uses). There is no
// public/images/footer/social/ folder, so do not build this path by
// guessing `${id}.png` — keep the explicit file name here.
export const FOOTER_SOCIALS = [
  { id: "facebook", label: "Facebook", href: "#", src: "/images/services/facebook-smm-panel-icon.png" },
  { id: "instagram", label: "Instagram", href: "#", src: "/images/services/instagram-smm-panel-icon.png" },
  { id: "linkedin", label: "LinkedIn", href: "#", src: "/images/services/linkedin-smm-panel-icon.png" },
  { id: "x-twitter", label: "X (Twitter)", href: "#", src: "/images/services/x-twitter-smm-panel-icon.png" },
  { id: "tiktok", label: "TikTok", href: "#", src: "/images/services/tiktok-smm-panel-icon.png" },
  { id: "telegram", label: "Telegram", href: "#", src: "/images/services/telegram-smm-panel-icon.png" },
] as const;

export const FOOTER_COPYRIGHT =
  "© Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)";

export const FOOTER_LEGAL: FooterLink[] = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms & Conditions", href: "#terms" },
];
