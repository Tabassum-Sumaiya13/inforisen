// src/data/services.ts
// Platform dataset for the SMM Panel Services section (tabs + panel).
// Only the Facebook copy is from Figma; the other 12 platform texts were
// written for the implementation (see design-spec.md section 4).
// Icons live in public/images/services/ as <slug>-smm-panel-icon.png
// (FB tab also uses facebook-badge.png for the panel badge).

type Platform = { slug: string; name: string; text: string };

export const PLATFORMS: Platform[] = [
  {
    slug: "facebook",
    name: "Facebook",
    text: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  },
  {
    slug: "instagram",
    name: "Instagram",
    text: "Grow your Instagram profile with followers, likes, views, and story engagement delivered at a steady, natural pace. Our panel keeps your account safe while building the social proof that turns visitors into loyal followers and customers.",
  },
  {
    slug: "youtube",
    name: "YouTube",
    text: "Boost your YouTube channel with views, watch time, likes, comments, and subscribers. Strong early engagement helps your videos get noticed, ranked higher, and recommended to a much wider audience.",
  },
  {
    slug: "linkedin",
    name: "LinkedIn",
    text: "Build authority on LinkedIn with followers, post reactions, and page engagement. Our services help brands, recruiters, and professionals look credible and reach decision-makers in their industry.",
  },
  {
    slug: "x-twitter",
    name: "X (Twitter)",
    text: "Increase your reach on X with followers, likes, reposts, and impressions. Get your posts and campaigns seen faster, join trending conversations, and grow an audience that actually engages.",
  },
  {
    slug: "tiktok",
    name: "TikTok",
    text: "Push your TikTok videos further with views, likes, shares, and followers. Early engagement gives your content a better chance of landing on the For You page and going viral.",
  },
  {
    slug: "telegram",
    name: "Telegram",
    text: "Grow your Telegram channel or group with members, post views, and reactions. A bigger, more active community makes your announcements, offers, and content far more trusted and effective.",
  },
  {
    slug: "spotify",
    name: "Spotify",
    text: "Help your music get heard with Spotify plays, followers, and playlist saves. Build momentum for new releases and give your tracks the numbers that attract listeners and playlist curators.",
  },
  {
    slug: "sound-cloud",
    name: "Sound Cloud",
    text: "Lift your SoundCloud tracks with plays, likes, reposts, and followers. Stand out in a crowded feed, grow your fan base, and show the world your sound is worth listening to.",
  },
  {
    slug: "threads",
    name: "Threads",
    text: "Get more from Threads with followers, likes, replies, and reposts. Start conversations, build an early audience, and keep your brand visible on one of the fastest-growing social platforms.",
  },
  {
    slug: "discord",
    name: "Discord",
    text: "Grow your Discord server with new members and an active community. A lively server attracts more people, keeps them engaged, and makes your brand or project look established from day one.",
  },
  {
    slug: "website-traffic",
    name: "Traffic",
    text: "Drive visitors to your website with our traffic services. Increase visits, improve your site's activity, and support your marketing campaigns with a steady flow of new users.",
  },
  {
    slug: "shopee",
    name: "Shopee",
    text: "Make your Shopee store stand out with followers, product likes, and views. More activity builds buyer trust, improves your visibility in search, and helps turn browsers into paying customers.",
  },
];
