import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkles } from "@/components/ui/Sparkles";
import { Tag } from "@/components/ui/Tag";
import { socialMediaContent as c } from "@/data/social-media";
import { BenefitAccordion } from "../social-media/BenefitAccordion";
import { WaveLinesBg } from "../social-media/WaveLinesBg";

export function SocialMedia ()
{
    return (
        <section
            id="social-media-marketing"
            aria-labelledby="social-media-title"
            className="relative overflow-hidden bg-page py-12 lg:py-[173px]"
        >
            {/* Animated movable wave lines */}
            <WaveLinesBg />

            <Container className="relative grid items-start gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,685px)] lg:justify-between lg:gap-[30px]">
                <div className="flex flex-col items-start gap-8">
                    <Reveal className="flex flex-col items-start gap-2">
                        <Sparkles />
                        <Tag>{ c.tag }</Tag>
                        <h2
                            id="social-media-title"
                            className="mt-2 font-mono text-xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-2xl lg:text-[28px]"
                        >
                            <span className="text-primary">{ c.titleLead }</span> { c.titleRest }
                        </h2>
                        <p className="max-w-[357px] pt-2 text-sm font-medium leading-normal text-body">
                            { c.paragraph }
                        </p>
                    </Reveal>
                    <Reveal delay={ 0.1 }>
                        <Button href={ c.cta.href } iconAfter={ <ArrowUpRight size={ 16 } /> } className="px-7">
                            { c.cta.label }
                        </Button>
                    </Reveal>
                </div>

                <Reveal delay={ 0.15 }>
                    <BenefitAccordion items={ c.items } />
                </Reveal>
            </Container>
        </section>
    );
}