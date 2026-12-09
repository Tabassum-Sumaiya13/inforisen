"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ORBIT_DOTS, PAYMENT_LOGOS } from "@/data/payment-methods";

// Figma frame "SVG" (1400 x 484): the three orbit ellipses
const ORBIT_ART = "/images/payment-methods/SVG.svg";

/** Figma box is 1400 x 524. Everything inside is placed in % so it scales. */
export function PaymentOrbit ()
{
    const reduce = useReducedMotion();

    return (
        <div className="@container relative aspect-[1400/524] w-full">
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
                    style={ {
                        left: `${ dot.x }%`,
                        top: `${ dot.y }%`,
                        animationDelay: `${ i * 0.4 }s`,
                    } }
                >
                    <span className="size-1.5 rounded-full bg-light" />
                </span>
            ) ) }

            <ul aria-label="Supported payment methods" className="absolute inset-0">
                { PAYMENT_LOGOS.map( ( logo, i ) => (
                    <li
                        key={ logo.id }
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={ { left: `${ logo.x }%`, top: `${ logo.y }%` } }
                    >
                        <motion.div
                            title={ logo.name }
                            className="grid aspect-square w-[clamp(2.5rem,5.714cqw,5rem)] place-items-center rounded-full bg-chip shadow-[-4px_-4px_10px_rgba(255,255,255,0.4)]"
                            animate={ reduce ? undefined : { y: [ 0, -8, 0 ] } }
                            transition={ {
                                duration: 4 + ( i % 3 ),
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: i * 0.35,
                            } }
                            whileHover={ reduce ? undefined : { scale: 1.1 } }
                        >
                            <span
                                className="relative block"
                                style={ {
                                    width: `${ ( logo.width / 80 ) * 100 }%`,
                                    aspectRatio: `${ logo.width } / ${ logo.height }`,
                                } }
                            >
                                <Image
                                    src={ `/images/payment-methods/logos/${ logo.file }.png` }
                                    alt={ logo.name }
                                    fill
                                    sizes="80px"
                                    className="object-contain"
                                />
                            </span>
                        </motion.div>
                    </li>
                ) ) }
            </ul>
        </div>
    );
}