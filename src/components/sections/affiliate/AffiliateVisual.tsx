"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { affiliateContent } from "@/data/affiliate";

const v = affiliateContent.visual;

function Float ( {
    children,
    style,
    delay = 0,
}: {
    children: React.ReactNode;
    style: React.CSSProperties;
    delay?: number;
} )
{
    const reduce = useReducedMotion();
    return (
        <motion.div
            className="absolute"
            style={ style }
            animate={ reduce ? undefined : { y: [ 0, -10, 0 ] } }
            transition={ { duration: 5, repeat: Infinity, ease: "easeInOut", delay } }
        >
            { children }
        </motion.div>
    );
}

export function AffiliateVisual ()
{
    return (
        <div
            aria-hidden
            className="relative mx-auto aspect-[557/586] w-full max-w-[557px]"
        >
            {/* orange rounded square */ }
            <div
                className="absolute rounded-[40px] bg-linear-to-br from-primary to-primary-deep shadow-[0_8px_32px] shadow-primary/50"
                style={ v.square }
            />

            {/* character: head pops out the top, body is cut at the square's bottom/right edge */ }
            <div
                className="absolute [clip-path:inset(0_14.4%_4.6%_0_round_0_0_40px_0)]"
                style={ v.character.style }
            >
                <Image src={ v.character.src } alt="" fill sizes="340px" className="object-contain" />
            </div>

            <Float style={ v.network.style } delay={ 0.4 }>
                <Image src={ v.network.src } alt="" fill sizes="230px" className="object-contain" />
            </Float>
            <Float style={ v.panel.style }>
                <Image src={ v.panel.src } alt="" fill sizes="270px" className="object-contain" />
            </Float>
        </div>
    );
}