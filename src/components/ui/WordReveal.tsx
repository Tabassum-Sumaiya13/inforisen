"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE_OUT_EXPO, REVEAL_DURATION, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/cn";

export type RevealLine = { text: string; className?: string };

type WordRevealProps = { lines: RevealLine[]; className?: string; delay?: number; as?: "h1" | "h2"; inView?: boolean };

export function WordReveal ( { lines, className, delay = 0, as: heading = "h1", inView = false }: WordRevealProps )
{
    const reduce = useReducedMotion();
    const Heading = heading === "h2" ? motion.h2 : motion.h1;
    const words = lines.map( ( l ) => l.text.split( " " ) );

    // Trigger on the heading box itself (words start clipped inside their
    // overflow-hidden wrappers, so observing each word would never fire);
    // children inherit the show state and stagger in word order.
    const parentVariants: Variants = {
        hidden: {},
        show: { transition: { staggerChildren: 0.06, delayChildren: delay } },
    };
    const wordVariants: Variants = {
        hidden: { y: reduce ? 0 : "110%" },
        show: { y: 0, transition: { duration: REVEAL_DURATION, ease: EASE_OUT_EXPO } },
    };

    return (
        <Heading
            className={ className }
            variants={ parentVariants }
            initial="hidden"
            { ...( inView
                ? { whileInView: "show", viewport: VIEWPORT_ONCE }
                : { animate: "show" } ) }
        >
            { lines.map( ( line, li ) => (
                <span key={ line.text } className={ cn( "block", line.className ) }>
                    { words[ li ].map( ( word, wi ) => (
                        <Fragment key={ `${ word }-${ wi }` }>
                            <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                                <motion.span className="inline-block" variants={ wordVariants }>
                                    { word }
                                </motion.span>
                            </span>
                            { wi < words[ li ].length - 1 && " " }
                        </Fragment>
                    ) ) }
                </span>
            ) ) }
        </Heading>
    );
}
