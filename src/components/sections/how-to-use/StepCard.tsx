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

    // emerge tied to scroller progress: card i finishes at 30% + i*13% of
    // the pass, so the last card is fully visible at 82% — well before the
    // section scrolls past
    const reduce = useReducedMotion();
    const ctxProgress = useContext( StepProgressContext );
    const fallback = useMotionValue( 1 );
    const progress = ctxProgress ?? fallback;
    const start = index * 0.13;
    const opacity = useTransform( progress, [ start, start + 0.3 ], [ 0, 1 ] );
    const y = useTransform( progress, [ start, start + 0.3 ], [ 36, 0 ] );
    const cardScale = useTransform( progress, [ start, start + 0.3 ], [ 0.94, 1 ] );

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