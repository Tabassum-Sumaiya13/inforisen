export type ReviewPlatform = {
  name: string;
  logo: string;
  width: number;
  height: number;
  rating: number;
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
    },
    {
      name: "Trustpilot",
      logo: "/images/why-choose/trustpilot.svg",
      width: 217,
      height: 60,
      rating: 5,
    },
    {
      name: "Facebook",
      logo: "/images/why-choose/facebook.svg",
      width: 217,
      height: 60,
      rating: 5,
    },
  ],
} satisfies {
  tag: string;
  title: string;
  platforms: ReviewPlatform[];
};
