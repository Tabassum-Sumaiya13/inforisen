import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/data/how-to-use";
import { StepCard } from "./how-to-use/StepCard";
import { StepScroller } from "./how-to-use/StepScroller";

// Figma layer "World Map" (1400 x 1232, starts 212px from the top)
const WORLD_MAP = encodeURI( "/images/how-to-use/World Map.png" );

export function HowToUse ()
{
    return (
        <section
            id="how-to-use"
            aria-labelledby="how-to-use-title"
            className="relative overflow-x-clip"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-[212px] mx-auto hidden max-w-[1400px] lg:block"
            >
                <Image
                    src={ WORLD_MAP }
                    alt=""
                    width={ 1400 }
                    height={ 1232 }
                    sizes="1400px"
                    className="h-auto w-full"
                />
            </div>

            <Container className="relative flex flex-col items-center gap-10 lg:gap-[60px]">
                <SectionHeading tag="How does SMM Panel Work?" id="how-to-use-title" titleClassName="capitalize">
                    <span className="block lg:whitespace-nowrap">Want to start placing orders on our panel?</span>
                    <span className="block text-primary lg:whitespace-nowrap">Follow these easy steps.</span>
                </SectionHeading>

                <StepScroller>
                    <ol className="relative z-[1] grid w-full grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-[60px]">
                        { STEPS.map( ( step, i ) => (
                            <StepCard key={ step.id } step={ step } index={ i } />
                        ) ) }
                    </ol>
                </StepScroller>

                <Reveal>
                    <Button
                        href="#signup"
                        magnetic
                        iconAfter={ <ArrowUpRight size={ 16 } aria-hidden className="relative" /> }
                        className="px-7"
                    >
                        Get Started
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}