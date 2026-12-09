export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
};

const QUOTE =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

const EMILY = {
  name: "Emily",
  role: "Social Media Influencer",
  avatar: "/images/feedback/emily.png",
};
const ZIN = {
  name: "Zin Min Khant",
  role: "Business Owner",
  avatar: "/images/feedback/zin-min-khant.png",
};

export const clientFeedback = {
  tag: "Testimonial",
  titleLead: "Client feedback on our",
  titleHighlight: "Cheap SMM Panel Services",
  description:
    "Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients.",
  testimonials: [
    { id: "t1", quote: QUOTE, rating: 5, ...EMILY },
    { id: "t2", quote: QUOTE, rating: 5, ...ZIN },
    { id: "t3", quote: QUOTE, rating: 5, ...EMILY },
    { id: "t4", quote: QUOTE, rating: 5, ...ZIN },
  ],
} satisfies {
  tag: string;
  titleLead: string;
  titleHighlight: string;
  description: string;
  testimonials: Testimonial[];
};
