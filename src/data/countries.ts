export type CountryProvider = {
  id: string;
  title: string;
  text: string;
};

export type Flag = { name: string; src: string };

export const countries = {
  tag: "SMM Panel Provider",
  titleLead: "Best SMM Panel Provider",
  titleHighlight: "By Countries",
  description:
    "The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions",
  // order = top to bottom; even index = left column, odd = right column
  items: [
    {
      id: "usa",
      title: "Best SMM Panel in the USA",
      text: "YouTube dominates social media growth in the US market. inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    },
    {
      id: "india",
      title: "Best SMM Panel in India",
      text: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    },
    {
      id: "bangladesh",
      title: "Best SMM Panel in Bangladesh",
      text: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    },
    {
      id: "uk",
      title: "Best SMM Panel in the UK",
      text: "Facebook remains the dominant platform for UK businesses and brands. inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    },
  ] satisfies CountryProvider[],
  summaryLead:
    "These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the",
  summaryHighlight: "UK, USA, India, and Bangladesh.",
  flags: [
    { name: "United States", src: "/images/countries/usa.png" },
    { name: "India", src: "/images/countries/india.png" },
    { name: "Bangladesh", src: "/images/countries/bangladesh.png" },
    { name: "England", src: "/images/countries/england.png" },
  ] satisfies Flag[],
};