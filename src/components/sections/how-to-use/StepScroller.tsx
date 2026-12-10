"use client";

import { createContext, useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

// scroller progress (0→1 over the pin track / flow pass) for card emergence
export const StepProgressContext = createContext<MotionValue<number> | null>( null );

const TOP = 100;    // space under the fixed header
const HOLD = 1;  // line + camera finish at 90%, the last 10% is a pause

const LG = "(min-width: 1024px)";
function useLg ()
{
    return useSyncExternalStore(
        ( cb ) =>
        {
            const m = window.matchMedia( LG );
            m.addEventListener( "change", cb );
            return () => m.removeEventListener( "change", cb );
        },
        () => window.matchMedia( LG ).matches,
        () => false,
    );
}

export function StepScroller ( { children }: { children: ReactNode } )
{
    const reduce = useReducedMotion();
    const pinned = useLg() && !reduce;
    const trackRef = useRef<HTMLDivElement>( null );
    const cameraRef = useRef<HTMLDivElement>( null );
    const overflow = useRef( 0 );

    // pinned: progress over the tall track / normal: progress over the list
    const { scrollYProgress: pinP } = useScroll( { target: trackRef, offset: [ "start start", "end end" ] } );
    const { scrollYProgress: flowP } = useScroll( { target: cameraRef, offset: [ "start 70%", "end 70%" ] } );
    const pinProgress = useTransform( pinP, ( v ) => Math.min( 1, v / HOLD ) );
    const progress = pinned ? pinProgress : flowP;

    // camera: slide the cards up by however much they overflow the window
    const y = useTransform( pinProgress, ( p ) => -p * overflow.current );

    useEffect( () =>
    {
        const el = cameraRef.current;
        if ( !el ) return;
        const measure = () =>
        {
            overflow.current = Math.max( 0, el.offsetHeight - ( window.innerHeight - TOP - 32 ) );
        };
        measure();
        const ro = new ResizeObserver( measure );
        ro.observe( el );
        window.addEventListener( "resize", measure );
        return () =>
        {
            ro.disconnect();
            window.removeEventListener( "resize", measure );
        };
    }, [] );

    return (
        <div ref={ trackRef } className={ pinned ? "relative h-[230vh] w-full" : "relative w-full" }>
            <div
                className={ pinned ? "sticky w-full" : "w-full" }
                style={ pinned ? { top: TOP, height: `calc(100vh - ${ TOP }px)` } : undefined }
            >
                <motion.div ref={ cameraRef } className="relative w-full" style={ pinned ? { y } : undefined }>
                    <StepProgressContext.Provider value={ progress }>
                        { children }
                    </StepProgressContext.Provider>
                </motion.div>
            </div>
        </div>
    );
}