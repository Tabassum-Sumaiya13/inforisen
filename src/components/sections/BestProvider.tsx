import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { countries as c } from "@/data/countries";
import { CountryCard } from "./best-provider/CountryCard";

const COLS = "xl:grid-cols-[minmax(0,597px)_minmax(80px,1fr)_minmax(0,597px)]";
const ROWS = [ "xl:row-start-1", "xl:row-start-2", "xl:row-start-3", "xl:row-start-4" ];
const STEP = 184; // px between card centers (Figma)
const FIRST = 101; // px from the top to the first dot

export function BestProvider ()
{
    return (
        <section
            id="best-provider"
            aria-labelledby="best-provider-title"
            className="relative overflow-hidden bg-page py-16 lg:py-[100px]"
        >
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <span className="absolute -left-[20%] top-0 h-[60%] w-[60%] bg-radial from-primary/25 to-transparent" />
                <span className="absolute -right-[20%] bottom-0 h-[60%] w-[60%] bg-radial from-primary/20 to-transparent" />
            </div>

            <Container className="relative flex flex-col gap-14 lg:gap-24">
                <SectionHeading
                    tag={ c.tag }
                    id="best-provider-title"
                    description={ c.description }
                    className="mx-auto max-w-[885px]"
                >
                    { c.titleLead } <span className="text-primary">{ c.titleHighlight }</span>
                </SectionHeading>

                <div className={ cn( "relative grid gap-6 xl:gap-0 xl:pb-[18px] xl:grid-rows-[repeat(4,184px)]", COLS ) }>
                    { c.items.map( ( item, i ) => (
                        <Reveal
                            key={ item.id }
                            delay={ i * 0.08 }
                            className={ cn( "xl:self-start", i % 2 === 0 ? "xl:col-start-1" : "xl:col-start-3", ROWS[ i ] ) }
                        >
                            <CountryCard item={ item } side={ i % 2 === 0 ? "left" : "right" } />
                        </Reveal>
                    ) ) }

                    {/* center line, dots and dotted connectors (xl only) */ }
                    <div aria-hidden className={ cn( "pointer-events-none absolute inset-0 hidden xl:grid", COLS ) }>
                        <div className="relative col-start-2">
                            <span
                                className="absolute left-1/2 w-0.5 -translate-x-1/2 bg-primary/80"
                                style={ { top: FIRST, height: STEP * ( c.items.length - 1 ) } }
                            />
                            { c.items.map( ( item, i ) => (
                                <span key={ item.id }>
                                    <span
                                        className={ cn(
                                            "absolute h-0 w-[calc(50%-24px)] border-t border-dotted border-primary/70",
                                            i % 2 === 0 ? "right-1/2" : "left-1/2",
                                        ) }
                                        style={ { top: FIRST + i * STEP } }
                                    />
                                    <span
                                        className="absolute left-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
                                        style={ { top: FIRST + i * STEP } }
                                    />
                                </span>
                            ) ) }
                        </div>
                    </div>
                </div>

                <Reveal className="mx-auto w-full max-w-[888px]">
                    <div className="flex flex-col items-center gap-4 rounded-2xl bg-glass p-6 text-center sm:p-8">
                        <p className="max-w-[824px] text-sm leading-normal text-light">
                            { c.summaryLead } <span className="font-semibold text-primary">{ c.summaryHighlight }</span>
                        </p>
                        <ul className="flex flex-wrap justify-center gap-2">
                            { c.flags.map( ( f ) => (
                                <li key={ f.name }>
                                    <Image
                                        src={ f.src }
                                        alt={ `${ f.name } flag` }
                                        width={ 100 }
                                        height={ 58 }
                                        className="h-[58px] w-[100px] rounded object-cover"
                                    />
                                </li>
                            ) ) }
                        </ul>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}