"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";

export function ScrollLine ( { className }: { className?: string } )
{
    const ref = useRef<HTMLDivElement>( null );
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll( { target: ref, offset: [ "start 75%", "end 60%" ] } );
    const progress = useSpring( scrollYProgress, { stiffness: 120, damping: 30 } );
    const top = useTransform( progress, ( v ) => `${ v * 100 }%` );

    return (
        <div ref={ ref } aria-hidden className={ cn( "pointer-events-none absolute w-px bg-line/40", className ) }>
            <motion.div
                className="absolute inset-0 origin-top bg-linear-to-b from-primary to-primary-deep"
                style={ { scaleY: reduce ? 1 : progress } }
            />
            { !reduce && (
                <motion.span
                    className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]"
                    style={ { top } }
                />
            ) }
        </div>
    );
}