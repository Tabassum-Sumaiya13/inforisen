export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-smm-panel",
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    id: "account-safe",
    question: "Is my account safe? Do you need my password?",
    answer:
      "No. We never ask for your password or bank details. You only share a public link. Every payment runs through verified payment gateways.",
  },
  {
    id: "delivery-speed",
    question: "How fast does delivery start?",
    answer:
      "Small orders start within 1 minute. You can track the live delivery status from your dashboard.",
  },
  {
    id: "refills",
    question: "Do you offer refills?",
    answer:
      "Yes. Many services come with a refill option. If your count drops, you can request a refill from your dashboard or through the API.",
  },
  {
    id: "refund",
    question: "Can I get a refund?",
    answer:
      "Yes. If an order cannot be completed, the unused amount goes back to your panel balance. You can also open a ticket and our support team will help.",
  },
  {
    id: "drip-feed",
    question: "What is drip feed delivery?",
    answer:
      "Drip feed delivers your order slowly over time instead of all at once. Growth looks natural and avoids sudden spikes that could flag your account.",
  },
  {
    id: "minimum-order",
    question: "What is the minimum order?",
    answer:
      "The minimum depends on the service. You can see the exact minimum and maximum on each service in the service list.",
  },
];
import type { BenefitItem } from "@/data/social-media";

// BenefitAccordion expects { id, title, text }
export const FAQ_ACCORDION_ITEMS: readonly BenefitItem[] = FAQ_ITEMS.map(
  ({ id, question, answer }) => ({ id, title: question, text: answer }),
);