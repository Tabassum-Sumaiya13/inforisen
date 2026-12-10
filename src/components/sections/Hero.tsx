import Image from "next/image";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WordReveal, type RevealLine } from "@/components/ui/WordReveal";
import { HeroVisual } from "./HeroVisual";

const HERO_LINES: RevealLine[] = [
  { text: "World's Best and" },
  { text: "Cheapest SMM Panel", className: "text-primary" },
  { text: "Services Provider" },
];

export function Hero ()
{
  return (
    <section
      id="home"
      className="relative min-h-[960px] overflow-hidden bg-page pb-16 pt-28 lg:pt-24"
    >
      {/* dark mode: Figma background */ }
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px] [[data-theme=light]_&]:hidden"
      >
        <Image
          src="/images/hero/hero-bg.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1920px) 1920px, 100vw"
          className="object-cover object-top"
        />
      </div>

      {/* light mode: soft orange glows */ }
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_70%_55%_at_70%_40%,rgba(255,138,61,0.28),transparent_70%),radial-gradient(ellipse_50%_40%_at_20%_60%,rgba(254,101,17,0.10),transparent_70%)] [[data-theme=light]_&]:block"
      />

      {/* ---------- content ---------- */ }
      <Container className="relative grid items-center gap-10 lg:grid-cols-[654fr_730fr] lg:gap-4">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-start gap-2">
              <Reveal>
                <Tag>World&apos;s #1 SMM PANEL</Tag>
              </Reveal>
              <WordReveal
                lines={ HERO_LINES }
                delay={ 0.1 }
                className="font-display text-[34px] leading-[1.2] text-light sm:text-[40px] lg:text-[48px]"
              />
            </div>
            <Reveal delay={ 0.2 }>
              <div className="flex max-w-[577px] flex-col gap-2 text-base font-medium leading-[1.6] text-body">
                <p>
                  4,562+ services across 12 platforms. 2.4M+ orders delivered.
                  Starting at $0.01/1K. Orders begin in 1 minute.
                </p>
                <p>Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={ 0.3 }>
            <div className="flex flex-wrap gap-3">
              <Button
                href="#signin"
                magnetic
                icon={ <Lock size={ 16 } aria-hidden className="relative" /> }
                className="w-[206px]"
              >
                Sign In
              </Button>
              <Button href="#signup" variant="secondary" magnetic className="w-[200px]">
                Create An Account
              </Button>
            </div>
          </Reveal>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}