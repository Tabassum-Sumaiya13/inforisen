"use client";

import { useRef } from "react";
import Image from "next/image";
import
{
    motion, useAnimationFrame, useInView, useMotionValue,
    useReducedMotion, useTransform, type MotionValue,
} from "framer-motion";
import { ORBIT_DOTS, PAYMENT_LOGOS } from "@/data/payment-methods";

const ORBIT_ART = "/images/payment-methods/SVG.svg";

type Logo = ( typeof PAYMENT_LOGOS )[ number ];

const BOX = { w: 1400, h: 524 };
const ORBIT = { cx: 700, cy: 242, k: 1400 / 484 }; // (estimated) ellipse center + width/height ratio
const SPEED = ( Math.PI * 2 ) / 60000;              // one turn per 60s

type OrbitLogoProps = {
    logo: Logo;
    i: number;
    angle: MotionValue<number>;
    reduce: boolean | null;
    onHover: ( v: boolean ) => void;
};

const round = ( n: number, digits = 2 ) => Number( n.toFixed( digits ) );

function OrbitLogo ( { logo, i, angle, reduce, onHover }: OrbitLogoProps )
{
    // Figma spot → radius + start angle on its own ellipse
    const dx = ( logo.x / 100 ) * BOX.w - ORBIT.cx;
    const dy = ( ( logo.y / 100 ) * BOX.h - ORBIT.cy ) * ORBIT.k;
    const rho = Math.hypot( dx, dy );
    const a0 = Math.atan2( dy, dx );

    const left = useTransform( angle, ( a ) => `${ round( ( ( ORBIT.cx + rho * Math.cos( a0 + a ) ) / BOX.w ) * 100 ) }%` );
    const top = useTransform( angle, ( a ) => `${ round( ( ( ORBIT.cy + ( rho * Math.sin( a0 + a ) ) / ORBIT.k ) / BOX.h ) * 100 ) }%` );

    // depth: -1 = back (top), +1 = front (bottom)
    const depth = useTransform( angle, ( a ) => Math.sin( a0 + a ) );

    // 0 on the front half, grows smoothly to 1 at the very back
    const back = useTransform( depth, ( d ) => Math.pow( Math.max( 0, -d ), 1.5 ) );

    const scale = useTransform( back, ( b ) => round( 1 - b * 0.3, 3 ) );        // 1 → 0.7
    const opacity = useTransform( back, ( b ) => round( 1 - b * 0.65, 3 ) );     // 1 → 0.35
    const filter = useTransform( back, ( b ) => ( b < 0.02 ? "none" : `blur(${ round( b * 5, 1 ) }px)` ) );
    const rotate = useTransform( depth, ( d ) => round( d * 8 ) );               // softer tilt (rounded for SSR parity)
    const zIndex = useTransform( depth, ( d ) => Math.round( d * 10 ) + 10 );
    const pointerEvents = useTransform( back, ( b ) => ( b > 0.6 ? "none" : "auto" ) );

    return (
        <motion.li
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={ { left, top, scale, rotate, zIndex, pointerEvents } }
            onPointerEnter={ () => onHover( true ) }
            onPointerLeave={ () => onHover( false ) }
        >
            <motion.div
                style={ { filter, opacity } }
                initial={ reduce ? false : { scale: 0 } }
                whileInView={ { scale: 1 } }
                viewport={ { once: true } }
                transition={ { type: "spring", stiffness: 200, damping: 15, delay: i * 0.07 } }
            >
                <motion.div
                    className="grid aspect-square w-[clamp(1.75rem,5.714cqw,5rem)] place-items-center rounded-full bg-chip shadow-[-4px_-4px_10px_rgba(255,255,255,0.4)]"
                    animate={ reduce ? undefined : { y: [ 0, -8, 0 ] } }
                    transition={ { duration: 4 + ( i % 3 ), repeat: Infinity, ease: "easeInOut", delay: i * 0.35 } }
                    whileHover={ reduce ? undefined : { scale: 1.1 } }
                >
                    <span
                        className="relative block"
                        style={ { width: `${ ( logo.width / 80 ) * 100 }%`, aspectRatio: `${ logo.width } / ${ logo.height }` } }
                    >
                        <Image
                            src={ `/images/payment-methods/logos/${ logo.file }.png` }
                            alt={ logo.name }
                            fill
                            sizes="(min-width: 1024px) 160px, 48px"
                            className="object-contain"
                        />
                    </span>
                </motion.div>
            </motion.div>

            <span
                aria-hidden
                className="glass pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium text-light opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:block"
            >
                { logo.name }
            </span>
        </motion.li>
    );
}

/** Figma box is 1400 x 524. Everything inside is placed in % so it scales. */
export function PaymentOrbit ()
{
    const reduce = useReducedMotion();
    const boxRef = useRef<HTMLDivElement>( null );
    const inView = useInView( boxRef );
    const paused = useRef( false );
    const angle = useMotionValue( 0 );

    useAnimationFrame( ( _, delta ) =>
    {
        if ( reduce || !inView || paused.current ) return;
        angle.set( angle.get() - delta * SPEED ); // minus = counter-clockwise (right to left)
    } );

    return (
        <div ref={ boxRef } className="@container relative aspect-[1400/524] w-full">
            <Image
                src={ ORBIT_ART }
                alt=""
                aria-hidden
                width={ 1400 }
                height={ 484 }
                unoptimized
                className="pointer-events-none absolute left-0 top-0 h-auto w-full max-w-none [[data-theme=light]_&]:opacity-30"
            />

            { ORBIT_DOTS.map( ( dot, i ) => (
                <span
                    key={ i }
                    aria-hidden
                    className="absolute grid size-3 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-light/30 motion-safe:animate-pulse"
                    style={ { left: `${ dot.x }%`, top: `${ dot.y }%`, animationDelay: `${ i * 0.4 }s` } }
                >
                    <span className="size-1.5 rounded-full bg-light" />
                </span>
            ) ) }

            <ul aria-label="Supported payment methods" className="absolute inset-0">
                { PAYMENT_LOGOS.map( ( logo, i ) => (
                    <OrbitLogo
                        key={ logo.id }
                        logo={ logo }
                        i={ i }
                        angle={ angle }
                        reduce={ reduce }
                        onHover={ ( v ) => { paused.current = v; } }
                    />
                ) ) }
            </ul>
        </div>
    );
}