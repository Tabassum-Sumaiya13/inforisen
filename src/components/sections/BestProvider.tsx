import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MovingOrangeGlow } from "@/components/motion/MovingOrangeGlow";
import { countries as c } from "@/data/countries";
import { BestProviderGrid } from "./best-provider/BestProviderGrid";

export function BestProvider() {
  return (
    <section
      id="best-provider"
      aria-labelledby="best-provider-title"
      className="relative overflow-hidden bg-page py-16 lg:py-[100px]"
    >
      <MovingOrangeGlow variant="corners" />

      <Container className="relative flex flex-col gap-14 lg:gap-24">
        <SectionHeading
          tag={c.tag}
          id="best-provider-title"
          description={c.description}
          className="mx-auto max-w-[885px]"
        >
          {c.titleLead} <span className="text-primary">{c.titleHighlight}</span>
        </SectionHeading>

        <BestProviderGrid items={c.items} />

        <Reveal className="mx-auto w-full max-w-[888px]">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-glass p-6 text-center sm:p-8">
            <p className="max-w-[824px] text-sm leading-normal text-light">
              {c.summaryLead}{" "}
              <span className="font-semibold text-primary">
                {c.summaryHighlight}
              </span>
            </p>
            <ul className="flex flex-wrap justify-center gap-2">
              {c.flags.map((f) => (
                <li key={f.name}>
                  <Image
                    src={f.src}
                    alt={`${f.name} flag`}
                    width={100}
                    height={58}
                    className="h-[58px] w-[100px] rounded object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
