"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
    EASE_OUT_EXPO,
    REVEAL_DURATION,
    REVEAL_Y,
    STAGGER_DELAY,
    VIEWPORT_ONCE,
} from "@/lib/motion";
import type { AdvantageItem } from "@/data/advantages";
import { AdvantageCard } from "./AdvantageCard";

type AdvantageCarouselProps = { items: AdvantageItem[]; label: string };

/** Looping slider. Cards: 3 on desktop, 2 on tablet, 1 on mobile. Controls = Figma 106 x 14. */
export function AdvantageCarousel ( { items, label }: AdvantageCarouselProps )
{
    const reduce = useReducedMotion();
    const [ start, setStart ] = useState( 0 );
    const count = items.length;

    const go = ( dir: 1 | -1 ) => setStart( ( s ) => ( s + dir + count ) % count );
    const ordered = Array.from( { length: count }, ( _, i ) => items[ ( start + i ) % count ] );

    // Card appearance: cards cascade in (fade + rise + settle) the first time
    // the carousel scrolls into view. Entrance-only: later slide changes are
    // handled by the layout spring below and never replay this.
    const containerVariants: Variants | undefined = reduce
        ? undefined
        : {
            hidden: {},
            show: { transition: { staggerChildren: STAGGER_DELAY, delayChildren: 0.04 } },
        };
    const cardVariants: Variants | undefined = reduce
        ? undefined
        : {
            hidden: { opacity: 0, y: REVEAL_Y, scale: 0.96 },
            show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: REVEAL_DURATION, ease: EASE_OUT_EXPO },
            },
        };

    return (
        <div className="flex flex-col items-center gap-8">
            <motion.div
                role="group"
                aria-roledescription="carousel"
                aria-label={ label }
                aria-live="polite"
                variants={ containerVariants }
                initial={ reduce ? undefined : "hidden" }
                whileInView={ reduce ? undefined : "show" }
                viewport={ VIEWPORT_ONCE }
                onPanEnd={ ( _, info ) =>
                {
                    if ( info.offset.x < -50 ) go( 1 );
                    else if ( info.offset.x > 50 ) go( -1 );
                } }
                className="-mx-2 w-[calc(100%+1rem)] touch-pan-y overflow-hidden px-2 py-2 -my-2"
            >
                <div className="flex gap-[31px]">
                    { ordered.map( ( item ) => (
                        <motion.div
                            key={ item.id }
                            layout
                            variants={ cardVariants }
                            transition={ reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 } }
                            className="w-full shrink-0 sm:w-[calc((100%-31px)/2)] lg:w-[calc((100%-62px)/3)]"
                        >
                            <AdvantageCard item={ item } />
                        </motion.div>
                    ) ) }
                </div>
            </motion.div>

            <div className="flex items-center gap-6">
                <button
                    type="button"
                    aria-label="Previous"
                    onClick={ () => go( -1 ) }
                    className="-m-4 p-4 text-light transition-colors hover:text-primary focus-visible:text-primary sm:-m-2 sm:p-2"
                >
                    <ChevronLeft size={ 14 } aria-hidden />
                </button>
                <span aria-hidden className="h-1 w-[30px] rounded-xl bg-primary" />
                <button
                    type="button"
                    aria-label="Next"
                    onClick={ () => go( 1 ) }
                    className="-m-4 p-4 text-primary transition-colors hover:text-light focus-visible:text-light sm:-m-2 sm:p-2"
                >
                    <ChevronRight size={ 14 } aria-hidden />
                </button>
            </div>
        </div>
    );
}