import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { MovingOrangeGlow } from "@/components/motion/MovingOrangeGlow";
import { Spotlight } from "@/components/motion/Spotlight";
import { STAGGER_DELAY } from "@/lib/motion";
import { cn } from "@/lib/cn";

// Icons are the Figma exports in public/icons/ (orange #FF8A3D baked in);
// the first frame is 62 x 50, the rest are 50 x 50.
const STATS: { label: string; value: number; icon: string; width: number; height: number }[] = [
    { label: "Total Active Users", value: 13485, icon: "/icons/active-users.svg", width: 62, height: 50 },
    { label: "Total Services", value: 4298, icon: "/icons/services.svg", width: 50, height: 50 },
    { label: "Total Users", value: 13590, icon: "/icons/total-users.svg", width: 50, height: 50 },
    { label: "Total Orders", value: 1390199, icon: "/icons/orders.svg", width: 50, height: 50 },
    { label: "Total Completed Orders", value: 1109869, icon: "/icons/complete-orders.svg", width: 50, height: 50 },
    { label: "Total Ticket", value: 10561, icon: "/icons/ticket.svg", width: 50, height: 50 },
];

/** Figma: 1920 x 672. Cards 327 x 186, gap 31, radius 12. Orange corner alternates right / left. */
export function Counter ()
{
    return (
        <section id="stats" className="relative overflow-hidden pb-5 pt-16 lg:pt-[133px]">
            {/* moving orange side glows (Figma star-2 / star-3, 672 x 723, blurred) */ }
            <MovingOrangeGlow variant="sides" />

            <Container className="relative flex flex-col items-center gap-[60px]">
                <div className="flex w-full flex-wrap justify-center gap-[31px]">
                    { STATS.map( ( { label, value, icon, width, height }, i ) => (
                        <Reveal
                            key={ label }
                            delay={ ( i % 4 ) * STAGGER_DELAY + Math.floor( i / 4 ) * STAGGER_DELAY }
                            className="w-full sm:w-[calc((100%-31px)/2)] lg:w-[calc((100%-93px)/4)]"
                        >
                            <Spotlight tilt max={ 8 } className="w-full rounded-xl">
                                <div
                                    className={ cn(
                                        "group card-hover flex h-[186px] flex-col items-center gap-8 rounded-xl border border-line/80 pt-[19px]",
                                        "bg-linear-to-br from-surface via-surface via-60% to-primary-deep/90",
                                        i % 2 === 1 && "bg-linear-to-bl",
                                    ) }
                                >
                                    <Image
                                        src={ icon }
                                        alt=""
                                        aria-hidden
                                        width={ width }
                                        height={ height }
                                        unoptimized
                                        className="transition-transform duration-300 group-hover:scale-110"
                                    />
                                    <div className="flex flex-col items-center gap-1 text-center">
                                        <p className="text-sm font-medium leading-[1.3] text-body">{ label }</p>
                                        <p className="text-[28px] font-semibold leading-[1.3] tabular-nums text-primary">
                                            <CountUp to={ value } />
                                        </p>
                                    </div>
                                </div>
                            </Spotlight>
                        </Reveal>
                    ) ) }
                </div>

                <Reveal delay={ 0.3 }>
                    <Button
                        href="#pricing"
                        magnetic
                        iconAfter={ <ArrowUpRight size={ 16 } aria-hidden className="relative transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /> }
                        className="w-[280px]"
                    >
                        Starting Prices
                    </Button>
                </Reveal>
            </Container>
        </section>
    );
}