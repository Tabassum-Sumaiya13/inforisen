export type StripeVariant = "left" | "center" | "right";

export type ReviewPlatform = {
  name: string;
  logo: string;
  width: number;
  height: number;
  rating: number;
  stripeVariant: StripeVariant;
};

export const whyChoose = {
  tag: "Why Choose Us",
  title: "Why Users Choose Us?",
  platforms: [
    {
      name: "Google",
      logo: "/images/why-choose/google.svg",
      width: 217,
      height: 75,
      rating: 5,
      stripeVariant: "left",
    },
    {
      name: "Trustpilot",
      logo: "/images/why-choose/trustpilot.svg",
      width: 217,
      height: 60,
      rating: 5,
      stripeVariant: "center",
    },
    {
      name: "Facebook",
      logo: "/images/why-choose/facebook.svg",
      width: 217,
      height: 60,
      rating: 5,
      stripeVariant: "right",
    },
  ],
} satisfies {
  tag: string;
  title: string;
  platforms: ReviewPlatform[];
};
