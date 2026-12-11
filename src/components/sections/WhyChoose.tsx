import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STAGGER_DELAY } from "@/lib/motion";
import { whyChoose as c } from "@/data/why-choose";
import { ReviewCard } from "./why-choose/ReviewCard";
import { WhyChooseStage } from "./why-choose/WhyChooseStage";

export function WhyChoose() {
  return (
    <WhyChooseStage>
      <Container className="relative z-10 flex flex-col items-center gap-12">
        <SectionHeading tag={c.tag} id="why-choose-title">
          {c.title}
        </SectionHeading>

        <div className="flex w-full flex-wrap justify-center gap-[30px]">
          {c.platforms.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * STAGGER_DELAY}
              className="w-full sm:w-[calc(50%-15px)] lg:w-[calc(33.333%-20px)]"
            >
              <ReviewCard {...p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </WhyChooseStage>
  );
}
