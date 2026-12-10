import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { keyPowerContent as c } from "@/data/key-power";
import { KeyPowerCard } from "./key-power/KeyPowerCard";
import { Spotlight } from "@/components/motion/Spotlight";

export function KeyPower ()
{
    return (
        <section
            id="key-power"
            aria-labelledby="key-power-title"
            className="relative overflow-hidden bg-page py-12 lg:py-20"
        >
            {/* soft orange glow behind the cards */ }
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[80%] -translate-x-1/2 -translate-y-1/2 bg-radial from-primary/30 via-primary/10 to-transparent blur-3xl"
            />
            <Container className="relative flex flex-col items-center gap-12 lg:gap-[60px]">
                <SectionHeading
                    tag={ c.tag }
                    id="key-power-title"
                    description={ c.description }
                >
                    { c.titleLead } <span className="text-primary">{ c.titleHighlight }</span>
                </SectionHeading>

                <ul className="grid w-full gap-[30px] md:grid-cols-2 lg:grid-cols-3">
                    { c.items.map( ( item, i ) => (
                        <li key={ item.id }>
                            <Reveal delay={ ( i % 3 ) * 0.08 } className="h-full">
                                <KeyPowerCard item={ item } inverted={ i % 3 === 1 } />
                            </Reveal>
                        </li>
                    ) ) }
                </ul>

                <Reveal>
                    <Button href={ c.cta.href } iconAfter={ <ArrowUpRight size={ 16 } /> } className="px-7">
                        { c.cta.label }
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}