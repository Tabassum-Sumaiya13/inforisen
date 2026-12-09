"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

type ProviderVisualProps = { src: string; width: number; height: number };

export function ProviderVisual ( { src, width, height }: ProviderVisualProps )
{
    const reduce = useReducedMotion();
    return (
        <Reveal delay={ 0.15 } className="relative mx-auto w-full max-w-[639px] lg:mx-0">
            {/* soft orange glow (estimated) */ }
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px] [[data-theme=light]_&]:bg-primary/15"
            />
            <motion.div
                animate={ reduce ? undefined : { y: [ 0, -12, 0 ] } }
                transition={ { duration: 6, repeat: Infinity, ease: "easeInOut" } }
                className="relative mx-auto w-full max-w-[600px]"
            >
                <Image
                    src={ src }
                    alt=""
                    width={ width }
                    height={ height }
                    aria-hidden
                    priority={ false }
                    className="h-auto w-full"
                />
            </motion.div>
        </Reveal>
    );
}