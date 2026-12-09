export type StepCta = {
  label: string;
  href: string;
  variant: "primary" | "outline";
};

export type Step = {
  id: string;
  numeral: string;
  title: string;
  description: string;
  /** max width (px) of the text block, so the text wraps like Figma */
  textMaxWidth: number;
  cta: StepCta;
};

export const STEPS: readonly Step[] = [
  {
    id: "sign-up",
    numeral: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    textMaxWidth: 481,
    cta: { label: "Sign Up Now", href: "#signup", variant: "primary" },
  },
  {
    id: "add-funds",
    numeral: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    textMaxWidth: 550,
    cta: {
      label: "Check Payment Methods",
      href: "#payment-methods",
      variant: "outline",
    },
  },
  {
    id: "browse-services",
    numeral: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    textMaxWidth: 574,
    cta: { label: "Check Our Service", href: "#service", variant: "outline" },
  },
  {
    id: "place-order",
    numeral: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    textMaxWidth: 550,
    cta: { label: "Sign Up Now", href: "#signup", variant: "outline" },
  },
  {
    id: "get-result",
    numeral: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    textMaxWidth: 550,
    cta: { label: "Sign Up Now", href: "#signup", variant: "outline" },
  },
];
