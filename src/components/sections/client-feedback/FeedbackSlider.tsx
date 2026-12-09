"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { Testimonial } from "@/data/client-feedback";
import { Container } from "@/components/ui/Container";
import { TestimonialCard } from "./TestimonialCard";

const TICKS = [ 1, 2, 3, 4, 5 ].map( ( n ) => ( n / 6 ) * 100 );
const AUTOPLAY_MS = 4500;
const RESUME_MS = 6000;
const GAP = 30; // matches gap-[30px] below

/**
 * Full-bleed scroll-snap row + scrub bar (1400 x 20) bound to the scroll position.
 * Auto-advances one card at a time and loops. Pauses on hover/focus/user scroll,
 * when off-screen, and for reduced-motion users (no auto-move at all then).
 */
export function FeedbackSlider ( { items, label }: { items: Testimonial[]; label: string } )
{
    const ref = useRef<HTMLDivElement>( null );
    const reduce = useReducedMotion();
    const inView = useInView( ref, { margin: "-60px" } );
    const [ progress, setProgress ] = useState( 0.5 );
    const [ hovered, setHovered ] = useState( false );
    const [ focused, setFocused ] = useState( false );
    const [ userPaused, setUserPaused ] = useState( false );
    const resumeRef = useRef<number | undefined>( undefined );
    const paused = hovered || focused || userPaused;

    const update = useCallback( () =>
    {
        const el = ref.current;
        if ( !el ) return;
        const max = el.scrollWidth - el.clientWidth;
        setProgress( max > 0 ? el.scrollLeft / max : 0 );
    }, [] );

    useEffect( () =>
    {
        const el = ref.current;
        if ( !el ) return;
        if ( window.matchMedia( "(min-width: 1024px)" ).matches )
        {
            el.scrollLeft = ( el.scrollWidth - el.clientWidth ) / 2;
        }
        update();
    }, [ update ] );

    /** Stop auto-move after the user scrolls/scrubs, then resume after a quiet period. */
    const markInteraction = useCallback( () =>
    {
        setUserPaused( true );
        window.clearTimeout( resumeRef.current );
        resumeRef.current = window.setTimeout( () => setUserPaused( false ), RESUME_MS );
    }, [] );

    useEffect( () => () => window.clearTimeout( resumeRef.current ), [] );

    useEffect( () =>
    {
        if ( reduce || paused || !inView ) return;
        const id = window.setInterval( () =>
        {
            const el = ref.current;
            if ( !el || document.hidden ) return;
            const first = el.firstElementChild as HTMLElement | null;
            const step = ( first?.getBoundingClientRect().width ?? 0 ) + GAP;
            const max = el.scrollWidth - el.clientWidth;
            if ( step <= 0 || max <= 0 ) return;
            if ( el.scrollLeft >= max - step / 2 )
            {
                el.scrollTo( { left: 0, behavior: "smooth" } );
            } else
            {
                el.scrollBy( { left: step, behavior: "smooth" } );
            }
        }, AUTOPLAY_MS );
        return () => window.clearInterval( id );
    }, [ reduce, paused, inView ] );

    const scrubTo = ( value: number ) =>
    {
        const el = ref.current;
        if ( !el ) return;
        markInteraction();
        el.scrollLeft = ( value / 100 ) * ( el.scrollWidth - el.clientWidth );
    };

    return (
        <div
            className="flex flex-col gap-10 lg:gap-[60px]"
            onMouseEnter={ () => setHovered( true ) }
            onMouseLeave={ () => setHovered( false ) }
            onFocus={ () => setFocused( true ) }
            onBlur={ () => setFocused( false ) }
        >
            <div
                ref={ ref }
                role="group"
                aria-roledescription="carousel"
                aria-label={ label }
                onScroll={ update }
                onPointerDown={ markInteraction }
                onTouchStart={ markInteraction }
                className="flex snap-x snap-mandatory gap-[30px] overflow-x-auto px-5 [scrollbar-width:none] lg:[mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] [&::-webkit-scrollbar]:hidden"
            >
                { items.map( ( item ) => (
                    <TestimonialCard key={ item.id } { ...item } />
                ) ) }
            </div>

            <Container>
                <div className="relative h-5">
                    <input
                        type="range"
                        min={ 0 }
                        max={ 100 }
                        step={ 1 }
                        value={ Math.round( progress * 100 ) }
                        onChange={ ( e ) => scrubTo( Number( e.target.value ) ) }
                        aria-label="Scroll testimonials"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    />
                    <div aria-hidden className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-glass" />
                    <div
                        aria-hidden
                        className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-linear-to-r from-emerald-300 via-primary to-amber-200"
                        style={ { width: `calc((100% - 20px) * ${ progress } + 10px)` } }
                    />
                    { TICKS.map( ( left ) => (
                        <span
                            key={ left }
                            aria-hidden
                            className="absolute top-0.5 h-[18px] w-px bg-light/50"
                            style={ { left: `${ left }%` } }
                        />
                    ) ) }
                    <span
                        aria-hidden
                        className="absolute top-0 size-5 rounded-full border-2 border-primary-deep bg-page peer-focus-visible:ring-2 peer-focus-visible:ring-primary"
                        style={ { left: `calc((100% - 20px) * ${ progress })` } }
                    />
                </div>
            </Container>
        </div>
    );
}