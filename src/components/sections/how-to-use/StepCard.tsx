"use client";

import { useContext } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/LockIcon";
import { Spotlight } from "@/components/motion/Spotlight";
import { PopIn } from "@/components/motion/PopIn";
import { StepProgressContext } from "./StepScroller";
import type { Step } from "@/data/how-to-use";

// Figma layer "Abstract Design" (942 x 706)
const PATTERN = encodeURI( "/images/how-to-use/Abstract Design.svg" );

type StepCardProps = {
    step: Step;
    index: number;
};

export function StepCard ( { step, index }: StepCardProps )
{
    const { cta } = step;
    // desktop: III bottom-right, IV bottom-left (snake flow); mobile keeps DOM order
    const pos = index === 2 ? "lg:col-start-2 lg:row-start-2" : index === 3 ? "lg:col-start-1 lg:row-start-2" : undefined;

    // emerge timed to the line: each card finishes emerging just as the
    // fill reaches its badge (arrivals measured by StepPath), so the line
    // never draws into a card that has not appeared yet. Card 1 starts
    // slightly before the pin so it is already emerging when the pin lands.
    const reduce = useReducedMotion();
    const ctx = useContext( StepProgressContext );
    const fallback = useMotionValue( 1 );
    const progress = ctx?.progress ?? fallback;
    const a = ctx?.arrivals ?? [];
    const hasA = a.length > index;
    // Never start emerging before the line has passed the previous badge, and
    // keep a minimum emergence window. The first hop (card 1 -> card 2) is only
    // the 60px gap (~5% of the path), so a fixed 0.18 lead-in used to start
    // card 2 before progress 0 — both cards were already shown when the pin landed.
    const MIN_WINDOW = 0.08;
    const start = hasA
        ? ( index === 0 ? 0.0 : Math.max( a[ index - 1 ], a[ index ] - 0.14 ) )
        : Math.max( 0, index * 0.16 );
    const end = hasA
        ? ( index === 0 ? 0.07 : Math.max( a[ index ], start + MIN_WINDOW ) )
        : Math.min( 1, start + 0.12 );
    const opacity = useTransform( progress, [ start, end ], [ 0, 1 ] );
    const y = useTransform( progress, [ start, end ], [ 28, 0 ] );
    const cardScale = useTransform( progress, [ start, end ], [ 0.95, 1 ] );

    return (
        <motion.li className={ pos } style={ reduce ? undefined : { opacity, y, scale: cardScale } }>
            <div className="group/step relative h-full pl-4">
                <Spotlight className="h-full rounded-[20px]">
                    <article data-step-card className="group relative flex h-full flex-col items-start gap-6 overflow-clip rounded-[20px] border border-line bg-surface px-6 py-8 transition duration-300 hover:-translate-y-1 hover:border-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-10">
                        <Image
                            src={ PATTERN }
                            alt=""
                            aria-hidden
                            width={ 942 }
                            height={ 706 }
                            unoptimized
                            className="pointer-events-none absolute -top-px left-[calc(50%+156px)] max-w-none -translate-x-1/2 select-none"
                        />

                        <div
                            className="relative flex flex-col gap-3"
                            style={ { maxWidth: step.textMaxWidth } }
                        >
                            <h3 className="text-2xl font-semibold leading-normal text-light">
                                <span className="sr-only">Step { index + 1 }: </span>
                                { step.title }
                            </h3>
                            <p className="text-sm font-medium leading-normal text-body">
                                { step.description }
                            </p>
                        </div>

                        <Button
                            href={ cta.href }
                            variant={ cta.variant }
                            icon={ cta.variant === "primary" ? <LockIcon /> : undefined }
                            className="px-7"
                        >
                            { cta.label }
                        </Button>
                    </article>
                </Spotlight>

                {/* roman number badge, half outside the card (Figma: 32 x 32, top 40) */ }
                <PopIn
                    delay={ 0.2 + ( index % 2 ) * 0.12 }
                    className="absolute left-0 top-10 z-10 flex size-8 items-center justify-center rounded bg-gradient-to-b from-primary to-primary-deep/70 font-serif text-sm font-bold text-white backdrop-blur-[2px] transition-[scale] duration-300 group-hover/step:scale-110"
                >
                    { step.numeral }
                </PopIn>
            </div>
        </motion.li>
    );
}