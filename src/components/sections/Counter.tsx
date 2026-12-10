import
{
    ArrowUpRight,
    ClipboardCheck,
    PackageCheck,
    Settings,
    Ticket,
    Users,
    UsersRound,
    type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { cn } from "@/lib/cn";

const STATS: { label: string; value: number; icon: LucideIcon }[] = [
    { label: "Total Active Users", value: 13485, icon: Users },
    { label: "Total Services", value: 4298, icon: Settings },
    { label: "Total Users", value: 13590, icon: UsersRound },
    { label: "Total Orders", value: 1390199, icon: ClipboardCheck },
    { label: "Total Completed Orders", value: 1109869, icon: PackageCheck },
    { label: "Total Ticket", value: 10561, icon: Ticket },
];

/** Figma: 1920 x 672. Cards 327 x 186, gap 31, radius 12. Orange corner alternates right / left. */
export function Counter ()
{
    return (
        <section id="stats" className="relative overflow-hidden pb-5 pt-16 lg:pt-[133px]">
            {/* orange side glows (Figma star-2 / star-3, 672 x 723, blurred) */ }
            <div aria-hidden className="pointer-events-none absolute inset-0 [[data-theme=light]_&]:opacity-40">
                <div className="absolute -left-[186px] top-0 h-[723px] w-[672px] bg-[radial-gradient(ellipse_at_center,rgba(255,138,61,0.55),transparent_65%)]" />
                <div className="absolute -right-[186px] top-0 h-[723px] w-[672px] bg-[radial-gradient(ellipse_at_center,rgba(255,138,61,0.55),transparent_65%)]" />
            </div>

            <Container className="relative flex flex-col items-center gap-[60px]">
                <div className="flex w-full flex-wrap justify-center gap-[31px]">
                    { STATS.map( ( { label, value, icon: Icon }, i ) => (
                        <Reveal
                            key={ label }
                            delay={ i * 0.08 }
                            className="w-full sm:w-[calc((100%-31px)/2)] lg:w-[calc((100%-93px)/4)]"
                        >
                            <Spotlight tilt max={ 8 } className="w-full rounded-xl">
                                <div
                                    className={ cn(
                                        "group flex h-[186px] flex-col items-center gap-8 rounded-xl border border-white/10 pt-[19px]",
                                        "shadow-[0_0_0_1px_rgba(143,84,46,0.8)] transition duration-300",
                                        "hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(255,138,61,0.9),0_16px_40px_rgba(255,138,61,0.18)]",
                                        "bg-linear-to-br from-surface via-surface via-60% to-primary-deep/90",
                                        i % 2 === 1 && "bg-linear-to-bl",
                                    ) }
                                >
                                    <Icon
                                        aria-hidden
                                        strokeWidth={ 1.5 }
                                        className="size-[50px] text-primary transition-transform duration-300 group-hover:scale-110"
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