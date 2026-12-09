export type BenefitItem = { id: string; title: string; text: string };

export const socialMediaContent = {
  tag: "Who can benefit",
  titleLead: "Who Can Benefit",
  titleRest: "From Our SMM Services?",
  paragraph:
    "From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget.",
  cta: { label: "Don’t Wait", href: "#signup" },
  wave: { src: "/images/social-media/wave-lines.svg" },
  items: [
    {
      id: "agencies",
      title: "Digital Marketing Agencies",
      text: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
    },
    // bodies below are written by us (Figma has only the first)
    {
      id: "ecommerce",
      title: "E-commerce & Local Businesses",
      text: "Social proof drives sales. Boost your product posts, page followers, and reviews-style engagement so new customers trust you faster. Start small from $0.01 per service and scale as your store grows.",
    },
    {
      id: "influencers",
      title: "Influencers & Content Creators",
      text: "Grow your reach on Instagram, TikTok, YouTube, and more without waiting months for momentum. Reliable delivery and low drop rates help your content get noticed by brands and new audiences.",
    },
    {
      id: "musicians",
      title: "Musicians & Artists",
      text: "Get your tracks heard. Add plays, followers, and engagement on Spotify, SoundCloud, and social platforms so your music reaches listeners and labels who are paying attention.",
    },
    {
      id: "startups",
      title: "Startups & New Brands",
      text: "A new brand has no audience yet. Build credibility from day one with affordable, steady growth across the platforms your customers use, without a big marketing budget.",
    },
    {
      id: "nonprofits",
      title: "Non-Profits & Event Organisers",
      text: "Spread your cause or promote your next event to more people. Affordable engagement and country-specific services help your message reach the right community.",
    },
  ],
} as const satisfies {
  tag: string;
  titleLead: string;
  titleRest: string;
  paragraph: string;
  cta: { label: string; href: string };
  wave: { src: string };
  items: readonly BenefitItem[];
};
