"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

type MagneticProps = { children: ReactNode; strength?: number; className?: string };

export function Magnetic ( { children, strength = 0.25, className }: MagneticProps )
{
    const reduce = useReducedMotion();
    const x = useMotionValue( 0 );
    const y = useMotionValue( 0 );
    const spring = { stiffness: 200, damping: 15, mass: 0.3 };
    const sx = useSpring( x, spring );
    const sy = useSpring( y, spring );

    function onMove ( e: PointerEvent<HTMLSpanElement> )
    {
        if ( reduce || e.pointerType !== "mouse" ) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set( ( e.clientX - ( r.left + r.width / 2 ) ) * strength );
        y.set( ( e.clientY - ( r.top + r.height / 2 ) ) * strength );
    }

    function reset ()
    {
        x.set( 0 );
        y.set( 0 );
    }

    return (
        <motion.span
            className={ cn( "inline-flex", className ) }
            style={ { x: sx, y: sy } }
            onPointerMove={ onMove }
            onPointerLeave={ reset }
        >
            { children }
        </motion.span>
    );
}