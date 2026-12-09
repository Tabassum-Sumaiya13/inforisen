import { ArrowUpRight, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

// size, left, top on the 1920 x 395 canvas (opacity 0.5)
const STARS = [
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
      {/* twinkling stars (swap Star for the exported SVG later) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {STARS.map((s, i) => (
          <Star
            key={i}
            className="absolute animate-pulse fill-primary text-primary opacity-50"
            style={{
              width: s.size,
              height: s.size,
              left: `${(s.left / 1920) * 100}%`,
              top: `${(s.top / 395) * 100}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      <Container className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <Reveal className="flex max-w-[585px] flex-col gap-4">
          <Tag className="self-start">Global Leader in SMM</Tag>
          <div className="flex flex-col gap-2">
            <h2 className="font-mono text-[26px] font-semibold leading-[1.33] tracking-[-0.04em] text-primary sm:text-4xl">
              #1 Global Growth Platform
            </h2>
            <p className="font-mono text-2xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-[32px]">
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>
          </div>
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
