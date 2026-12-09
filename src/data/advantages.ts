export type AdvantageItem = {
  id: string;
  title: string;
  description: string;
  icon: { src: string; width: number; height: number };
};

export type AdvantagesContent = {
  tag: string;
  titleLead: string;
  titleHighlight: string;
  description: string;
  items: AdvantageItem[];
};

export const keyFeatures: AdvantagesContent = {
  tag: "Key Features",
  titleLead: "Key Features of",
  titleHighlight: "Our SMM Panel",
  description:
    "From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run.",
  items: [
    {
      id: "api-integration",
      title: "API Integration",
      description:
        "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
      icon: {
        src: "/images/advantages/api-integration-smm-panel.png",
        width: 80,
        height: 80,
      },
    },
    {
      id: "mass-order",
      title: "Mass Order",
      description:
        "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
      icon: {
        src: "/images/advantages/massorder-smm-panel.png",
        width: 70,
        height: 70,
      },
    },
    {
      id: "drip-feed",
      title: "Drip Feed System",
      description:
        "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
      icon: {
        src: "/images/advantages/3d-refresh-clock-icon-ecommerce-update-concept-1.png",
        width: 80,
        height: 71,
      },
    },
  ],
};
