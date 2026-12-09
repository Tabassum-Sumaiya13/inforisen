export type KeyPowerItem = {
  id: string;
  title: string;
  text: string;
  icon: string;
};

export const keyPowerContent = {
  tag: "The key Power",
  titleLead: "Advantages of Using",
  titleHighlight: "Our Top SMM Panels Services",
  description:
    "Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption.",
  cta: { label: "Buy Now", href: "#pricing" },
  items: [
    {
      id: "high-quality",
      title: "High-Quality Engagements",
      text: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
      icon: "/images/key-power/high-quality.png",
    },
    {
      id: "wide-range",
      title: "Wide Range of Services",
      text: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
      icon: "/images/key-power/wide-range.png",
    },
    {
      id: "dashboard",
      title: "User-Friendly Dashboard",
      text: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
      icon: "/images/key-power/dashboard.png",
    },
    {
      id: "cost-effective",
      title: "Cost-Effective SMM Services (From $0.01)",
      text: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
      icon: "/images/key-power/cost-effective.png",
    },
    {
      id: "payment-systems",
      title: "10+ methods Payment Systems",
      text: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
      icon: "/images/key-power/payment-systems.png",
    },
    {
      id: "orders-start",
      title: "Orders start in 1 minute",
      text: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
      icon: "/images/key-power/orders-start.png",
    },
    {
      id: "support",
      title: "Avg response under 5 minutes (24/7 Support)",
      text: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly, maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
      icon: "/images/key-power/support.png",
    },
    {
      id: "refund",
      title: "Refund Opportunity",
      text: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
      icon: "/images/key-power/refund.png",
    },
    {
      id: "country-specific",
      title: "Country-Specific Services",
      text: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
      icon: "/images/key-power/country-specific.png",
    },
  ],
} as const satisfies {
  tag: string;
  titleLead: string;
  titleHighlight: string;
  description: string;
  cta: { label: string; href: string };
  items: readonly KeyPowerItem[];
};
