"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

type SpotlightProps = {
    children: ReactNode;
    className?: string;
    tilt?: boolean;
    max?: number; // max tilt in degrees
};

export function Spotlight ( { children, className, tilt = false, max = 6 }: SpotlightProps )
{
    const reduce = useReducedMotion();
    const rx = useMotionValue( 0 );
    const ry = useMotionValue( 0 );
    const spring = { stiffness: 150, damping: 15 };
    const rotateX = useSpring( rx, spring );
    const rotateY = useSpring( ry, spring );

    function onMove ( e: PointerEvent<HTMLDivElement> )
    {
        if ( e.pointerType !== "mouse" ) return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const px = ( e.clientX - r.left ) / r.width;
        const py = ( e.clientY - r.top ) / r.height;
        el.style.setProperty( "--mx", `${ px * 100 }%` );
        el.style.setProperty( "--my", `${ py * 100 }%` );
        if ( tilt && !reduce )
        {
            ry.set( ( px - 0.5 ) * max * 2 );
            rx.set( -( py - 0.5 ) * max * 2 );
        }
    }

    function onLeave ()
    {
        rx.set( 0 );
        ry.set( 0 );
    }

    return (
        <motion.div
            className={ cn( "group/spot relative", className ) }
            style={ { rotateX, rotateY, transformPerspective: 800 } }
            onPointerMove={ onMove }
            onPointerLeave={ onLeave }
        >
            { children }
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
                style={ {
                    background:
                        "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--primary) 22%, transparent), transparent 70%)",
                } }
            />
        </motion.div>
    );
}