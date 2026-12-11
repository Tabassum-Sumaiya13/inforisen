import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MovingOrangeGlow } from "@/components/motion/MovingOrangeGlow";
import { keyPowerContent as c } from "@/data/key-power";
import { KeyPowerGrid } from "./key-power/KeyPowerGrid";

export function KeyPower() {
  return (
    <section
      id="key-power"
      aria-labelledby="key-power-title"
      className="relative isolate overflow-hidden bg-page py-12 lg:py-20"
    >
      {/* moving orange glow behind the cards */}
      <MovingOrangeGlow variant="center" />
      <Container className="relative z-10 flex flex-col items-center gap-12 lg:gap-[60px]">
        <SectionHeading
          tag={c.tag}
          id="key-power-title"
          description={c.description}
        >
          {c.titleLead}{" "}
          <span className="text-primary">{c.titleHighlight}</span>
        </SectionHeading>

        <KeyPowerGrid items={c.items} />

        <Reveal>
          <Button
            href={c.cta.href}
            iconAfter={<ArrowUpRight size={16} />}
            className="max-w-full px-4 text-sm sm:px-7 sm:text-base"
          >
            {c.cta.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
