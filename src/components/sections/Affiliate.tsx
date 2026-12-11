import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LockIcon } from "@/components/ui/LockIcon";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkles } from "@/components/ui/Sparkles";
import { Tag } from "@/components/ui/Tag";
import { MovingOrangeGlow } from "@/components/motion/MovingOrangeGlow";
import { affiliateContent as c } from "@/data/affiliate";
import { AffiliateGridBg } from "./affiliate/AffiliateGridBg";
import { AffiliateVisual } from "./affiliate/AffiliateVisual";

export function Affiliate() {
  return (
    <section
      id="affiliate"
      aria-labelledby="affiliate-title"
      className="relative overflow-hidden bg-transparent py-12 lg:py-11"
    >
      <MovingOrangeGlow variant="right" />
      <AffiliateGridBg />
      {/* Fade the grid/glow into the black section above so the top
          edge blends instead of ending in a hard seam */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-page via-page/60 to-transparent lg:h-[240px]"
      />
      <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,557px)] lg:justify-between lg:gap-12">
        <div className="flex flex-col items-start gap-8">
          <Reveal className="flex flex-col items-start gap-2">
            <Sparkles />
            <Tag>{c.tag}</Tag>
            <h2
              id="affiliate-title"
              className="mt-2 font-mono text-xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-2xl lg:text-[28px]"
            >
              {c.titleLead}{" "}
              <span className="text-primary">{c.titleHighlight}</span>
            </h2>
            <div className="flex flex-col gap-2 pt-2 text-sm font-medium leading-normal text-body">
              {c.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href={c.cta.href} icon={<LockIcon />} className="px-7">
              {c.cta.label}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <AffiliateVisual />
        </Reveal>
      </Container>
    </section>
  );
}
