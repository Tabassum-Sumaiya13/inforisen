"use client";

import Image from "next/image";
import { useCallback, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";

const SCALE_SUFFIX = "";
const BG = encodeURI( `/icons/minimal-30-inswall-min-00030 1${ SCALE_SUFFIX }.png` );
const KNOB = `/icons/Fill${ SCALE_SUFFIX }.png`;

type Theme = "dark" | "light";

function subscribe ( cb: () => void )
{
    const mo = new MutationObserver( cb );
    mo.observe( document.documentElement, {
        attributes: true,
        attributeFilter: [ "data-theme" ],
    } );
    return () => mo.disconnect();
}
const getSnapshot = (): Theme =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark";
const getServerSnapshot = (): Theme => "dark";

/** Figma: 62 x 32 pill, knob 28 x 28 at left 32 / top 2 (= dark state). */
export function ThemeToggle ()
{
    const reduce = useReducedMotion();
    const theme = useSyncExternalStore( subscribe, getSnapshot, getServerSnapshot );
    const isDark = theme === "dark";

    const toggle = useCallback( () =>
    {
        const next: Theme = isDark ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try
        {
            localStorage.setItem( "theme", next );
        } catch { }
    }, [ isDark ] );

    return (
        <motion.button
            type="button"
            role="switch"
            aria-checked={ isDark }
            aria-label="Dark mode"
            title={ isDark ? "Switch to light mode" : "Switch to dark mode" }
            onClick={ toggle }
            whileHover={ reduce ? undefined : { scale: 1.06 } }
            whileTap={ reduce ? undefined : { scale: 0.94 } }
            className="relative h-8 w-[62px] shrink-0 overflow-hidden rounded-full bg-[#f7f2f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            <Image
                src={ BG }
                alt=""
                fill
                sizes="62px"
                className={ `object-cover transition-opacity duration-300 ${ isDark ? "opacity-100" : "opacity-60" }` }
            />

            {/* knob: slides 30px, spins once */ }
            <motion.span
                initial={ false }
                animate={ { x: isDark ? 30 : 0, rotate: isDark ? 0 : 360 } }
                transition={
                    reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 26 }
                }
                className="absolute left-0.5 top-0.5 size-7"
            >
                <span className="absolute -inset-x-[34.25%] -bottom-[51.37%] -top-[17.12%]">
                    <Image src={ KNOB } alt="" fill sizes="48px" className="object-contain" />
                </span>
            </motion.span>
        </motion.button>
    );
}