import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChoose as c } from "@/data/why-choose";
import { ReviewCard } from "./why-choose/ReviewCard";

export function WhyChoose ()
{
    return (
        <section
            id="why-choose"
            aria-labelledby="why-choose-title"
            className="relative flex items-center overflow-hidden bg-page py-16 lg:min-h-[600px] lg:py-20"
        >
            <Image
                src="/images/why-choose/bg-gradient.svg"
                alt=""
                fill
                sizes="100vw"
                className="pointer-events-none object-cover [[data-theme=light]_&]:hidden"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-radial from-primary/15 to-transparent [[data-theme=light]_&]:block" />

            <Container className="relative flex flex-col items-center gap-12">
                <SectionHeading tag={ c.tag } id="why-choose-title">
                    { c.title }
                </SectionHeading>

                <div className="flex w-full flex-wrap justify-center gap-[30px]">
                    { c.platforms.map( ( p, i ) => (
                        <Reveal
                            key={ p.name }
                            delay={ i * 0.1 }
                            className="w-full sm:w-[calc(50%-15px)] lg:w-[calc(33.333%-20px)]"
                        >
                            <ReviewCard { ...p } />
                        </Reveal>
                    ) ) }
                </div>
            </Container>
        </section>
    );
}