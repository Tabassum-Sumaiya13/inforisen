"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const fmt = ( n: number ) => Math.round( n ).toLocaleString( "en-IN" ); // 13,90,199 like Figma

/** Counts from 0 to `to` when it enters the screen. */
export function CountUp ( {
    to,
    duration = 1.8,
    className,
}: {
    to: number;
    duration?: number;
    className?: string;
} )
{
    const ref = useRef<HTMLSpanElement>( null );
    const inView = useInView( ref, { once: true, margin: "-60px" } );
    const reduce = useReducedMotion();

    useEffect( () =>
    {
        const el = ref.current;
        if ( !el || !inView || reduce ) return;
        const controls = animate( 0, to, {
            duration,
            ease: "easeOut",
            onUpdate: ( v ) =>
            {
                el.textContent = fmt( v );
            },
        } );
        return () => controls.stop();
    }, [ inView, reduce, to, duration ] );

    return (
        <span ref={ ref } className={ className }>
            { fmt( to ) }
        </span>
    );
}