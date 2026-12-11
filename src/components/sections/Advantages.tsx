import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MovingOrangeGlow } from "@/components/motion/MovingOrangeGlow";
import type { AdvantagesContent } from "@/data/advantages";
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
            {/* moving 600px blurred orange ellipses */ }
            <MovingOrangeGlow variant="edges" />

            <Container className="relative flex flex-col gap-10 lg:gap-[60px]">
                <SectionHeading
                    tag={ content.tag }
                    id={ titleId }
                    description={ content.description }
                    className="mx-auto max-w-[885px]"
                >
                    { content.titleLead } <span className="text-primary">{ content.titleHighlight }</span>
                </SectionHeading>

                {/* cards animate in individually (stagger in AdvantageCarousel) */ }
                <AdvantageCarousel items={ content.items } label={ content.tag } />
            </Container>
        </section>
    );
}