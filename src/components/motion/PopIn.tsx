"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type PopInProps = { children: ReactNode; className?: string; delay?: number };

export function PopIn ( { children, className, delay = 0 }: PopInProps )
{
    const reduce = useReducedMotion();
    return (
        <motion.span
            aria-hidden
            className={ className }
            initial={ reduce ? false : { scale: 0, rotate: -90 } }
            whileInView={ { scale: 1, rotate: 0 } }
            viewport={ { once: true, amount: 1 } }
            transition={ { type: "spring", stiffness: 300, damping: 15, delay } }
        >
            { children }
        </motion.span>
    );
}