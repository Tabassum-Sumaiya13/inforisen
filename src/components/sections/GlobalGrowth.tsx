import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { WordReveal } from "@/components/ui/WordReveal";
import { FloatingStars, type StarSpec } from "@/components/motion/FloatingStars";

// size, left, top on the 1920 x 395 canvas (opacity 0.5)
const STARS: StarSpec[] = [
  { size: 14, left: 996, top: 25 },
  { size: 21, left: 127, top: 328 },
  { size: 56, left: 495, top: 300 },
  { size: 28, left: 739, top: 189 },
  { size: 16, left: 249, top: 98 },
  { size: 28, left: 1133, top: 272 },
  { size: 14, left: 1428, top: 173 },
  { size: 14, left: 1780, top: 106 },
];

export function GlobalGrowth() {
  return (
    <section id="about" className="relative overflow-hidden py-16 lg:py-20">
      {/* moving + twinkling stars */}
      <FloatingStars stars={ STARS } />

      <Container className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <Reveal className="flex max-w-[585px] flex-col gap-4">
          <Tag className="self-start">Global Leader in SMM</Tag>
          <WordReveal
            as="h2"
            inView
            className="font-mono text-2xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-[32px]"
            lines={[
              { text: "#1 Global Growth Platform", className: "text-[26px] font-semibold leading-[1.33] text-primary sm:text-4xl" },
              { text: "Join us today, and let's take your social media expertise to the next level!", className: "mt-2" },
            ]}
          />
        </Reveal>

        <Reveal delay={0.15} className="flex max-w-[584px] flex-col items-start gap-6">
          <p className="text-base font-medium leading-normal text-body">
            We started as a wholesale SMM panel built for resellers. We grew into a
            platform trusted by creators, agencies, and brands across 20+ countries,
            with one dashboard, fast delivery, and pricing that actually leaves room
            for profit.
          </p>
          <Button
            href="#contact"
            iconAfter={ <ArrowUpRight size={ 16 } aria-hidden className="relative" /> }
            className="w-full px-7 sm:w-[176px]"
          >            Get In Touch
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
