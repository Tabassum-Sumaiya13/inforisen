// src/data/blogs.ts
export type BlogPost = {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "what-is-smm-panel",
    category: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a…",
    image: "/images/blogs/smm-panel.png",
    href: "#blog",
  },
  {
    id: "tiktok-smm-panel-thailand",
    category: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title:
      "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,…",
    image: "/images/blogs/tiktok.png",
    href: "#blog",
  },
  {
    id: "facebook-smm-panel-bangladesh",
    category: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F…",
    image: "/images/blogs/facebook.png",
    href: "#blog",
  },
];
