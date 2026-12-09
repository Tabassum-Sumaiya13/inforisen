export type AffiliateLayer = {
  src: string;
  /** percentages of the 557 x 586 visual box (estimated from the screenshot) */
  style: {
    left?: string;
    right?: string;
    top?: string;
    bottom?: string;
    width: string;
    height: string;
  };
};

export const affiliateContent = {
  tag: "Affiliate & Child Panel",
  titleLead: "Want To Earn Money With",
  titleHighlight: "Affiliate & Child Panel In Bangladesh?",
  paragraphs: [
    "If you’re interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.",
    "Contact Us Now & Start Earning Instantly (Limited Offer).",
  ],
  cta: { label: "Sign Up for Free", href: "#signup" },
  visual: {
    square: { left: "12.6%", top: "13.7%", width: "75.2%", height: "71.5%" },
    character: {
      src: "/images/affiliate/character.png",
      style: { left: "36.6%", top: "3.8%", width: "59.8%", height: "85.3%" },
    },
    network: {
      src: "/images/affiliate/network-icon.png",
      style: { right: "0%", top: "9.5%", width: "40%", height: "38%" },
    },
    panel: {
      src: "/images/affiliate/panel-icon.png",
      style: { left: "0%", bottom: "0%", width: "47.4%", height: "45%" },
    },
  },
} as const;
