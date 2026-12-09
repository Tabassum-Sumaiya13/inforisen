import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AdvantagesContent } from "@/data/advantages";
import { AdvantageCard } from "./advantages/AdvantageCard";
import { AdvantageCarousel } from "./advantages/AdvantageCarousel";

type AdvantagesProps = { id: string; content: AdvantagesContent };

export function Advantages ( { id, content }: AdvantagesProps )
{
    const titleId = `${ id }-title`;
    return (
        <section
            id={ id }
            aria-labelledby={ titleId }
            className="relative overflow-hidden py-16 lg:py-[124px]"
        >
            {/* two 600px blurred ellipses (positions estimated) */ }
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <span className="absolute -left-[300px] bottom-[-250px] size-[600px] rounded-full bg-primary/25 blur-[150px] [[data-theme=light]_&]:bg-primary/15" />
                <span className="absolute -right-[300px] top-[80px] size-[600px] rounded-full bg-primary/25 blur-[150px] [[data-theme=light]_&]:bg-primary/15" />
            </div>

            <Container className="relative flex flex-col gap-10 lg:gap-[60px]">
                <SectionHeading
                    tag={ content.tag }
                    id={ titleId }
                    description={ content.description }
                    className="mx-auto max-w-[885px]"
                >
                    { content.titleLead } <span className="text-primary">{ content.titleHighlight }</span>
                </SectionHeading>

                <Reveal delay={ 0.1 }>
                    <AdvantageCarousel items={ content.items } label={ content.tag } />
                </Reveal>
            </Container>
        </section>
    );
}