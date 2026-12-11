"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import
{
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionValue,
} from "framer-motion";

type Pt = { x: number; y: number };
type Card = { l: number; t: number; r: number; b: number };

const R = 20;
const BADGE_TOP = 40;
const BADGE = 32;
const BADGE_MID = BADGE_TOP + BADGE / 2;

function offsetWithin ( el: HTMLElement, root: HTMLElement ): Pt
{
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = el;
    while ( node && node !== root )
    {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
    }
    return { x, y };
}

function roundedLine ( raw: Pt[], r: number )
{
    const p = raw.filter(
        ( pt, i ) => i === 0 || pt.x !== raw[ i - 1 ].x || pt.y !== raw[ i - 1 ].y,
    );
    if ( p.length < 2 ) return p.length ? `M${ p[ 0 ].x },${ p[ 0 ].y }` : "";
    let d = `M${ p[ 0 ].x },${ p[ 0 ].y }`;
    for ( let i = 1; i < p.length - 1; i++ )
    {
        const a = p[ i - 1 ];
        const b = p[ i ];
        const c = p[ i + 1 ];
        const l1 = Math.hypot( b.x - a.x, b.y - a.y );
        const l2 = Math.hypot( c.x - b.x, c.y - b.y );
        if ( !l1 || !l2 )
        {
            d += ` L${ b.x },${ b.y }`;
            continue;
        }
        const k = Math.min( r, l1 / 2, l2 / 2 );
        const s = {
            x: b.x + ( ( a.x - b.x ) / l1 ) * k,
            y: b.y + ( ( a.y - b.y ) / l1 ) * k,
        };
        const e = {
            x: b.x + ( ( c.x - b.x ) / l2 ) * k,
            y: b.y + ( ( c.y - b.y ) / l2 ) * k,
        };
        d += ` L${ s.x },${ s.y } Q${ b.x },${ b.y } ${ e.x },${ e.y }`;
    }
    const last = p[ p.length - 1 ];
    return `${ d } L${ last.x },${ last.y }`;
}

function buildPath ( cards: Card[] ): { d: string; arrivals: number[] }
{
    if ( cards.length < 2 ) return { d: "", arrivals: [] };
    const centre = ( c: Card ): Pt => ( { x: c.l, y: c.t + BADGE_MID } );
    const pts: Pt[] = [ centre( cards[ 0 ] ) ];
    const badgeAt: number[] = [ 0 ];
    for ( let i = 0; i < cards.length - 1; i++ )
    {
        const a = cards[ i ];
        const b = cards[ i + 1 ];
        if ( Math.abs( a.t - b.t ) >= 4 )
        {
            pts.push( { x: a.l, y: b.t + BADGE_MID } );
        }
        pts.push( centre( b ) );
        badgeAt.push( pts.length - 1 );
    }
    let total = 0;
    const cum: number[] = [ 0 ];
    for ( let i = 1; i < pts.length; i++ )
    {
        total += Math.hypot( pts[ i ].x - pts[ i - 1 ].x, pts[ i ].y - pts[ i - 1 ].y );
        cum.push( total );
    }
    const arrivals = total ? badgeAt.map( ( i ) => cum[ i ] / total ) : [];
    return { d: roundedLine( pts, R ), arrivals };
}

export function StepPath ( {
    progress: external,
    onArrivals,
}: {
    progress: MotionValue<number>;
    onArrivals?: ( arrivals: number[] ) => void;
} )
{
    const svgRef = useRef<SVGSVGElement>( null );
    const trackRef = useRef<SVGPathElement>( null );
    const cardElsRef = useRef<HTMLElement[]>( [] );
    const arrivalsRef = useRef<number[]>( [] );
    const activeRef = useRef( -1 );
    const hoverRef = useRef<number | null>( null );
    const cleanupHoverRef = useRef<( () => void ) | null>( null );
    const onArrivalsRef = useRef( onArrivals );
    useEffect( () =>
    {
        onArrivalsRef.current = onArrivals;
    }, [ onArrivals ] );

    const reduce = useReducedMotion();
    const [ geo, setGeo ] = useState( { d: "", w: 0, h: 0 } );

  const fillSource = useMotionValue(0);
  const fill = useSpring(fillSource, { stiffness: 240, damping: 32, mass: 0.3 });
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const dotOpacity = useTransform(fill, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

    useEffect( () =>
    {
        const root = svgRef.current?.parentElement;
        if ( !root ) return;
        const measure = () =>
        {
            const els = Array.from(
                root.querySelectorAll<HTMLElement>( "[data-step-card]" ),
            );
            const cards = els.map( ( el ) =>
            {
                const { x, y } = offsetWithin( el, root );
                return { l: x, t: y, r: x + el.offsetWidth, b: y + el.offsetHeight };
            } );
            const { d, arrivals } = buildPath( cards );
            cardElsRef.current = els;
            arrivalsRef.current = arrivals;
            onArrivalsRef.current?.( arrivals );
            activeRef.current = -1;
            hoverRef.current = null;
            els.forEach( ( el ) => el.removeAttribute( "data-step-active" ) );

            cleanupHoverRef.current?.();
            const offs: ( () => void )[] = [];
            els.forEach( ( el, i ) =>
            {
                const onEnter = ( e: PointerEvent ) =>
                {
                    if ( e.pointerType === "touch" ) return;
                    hoverRef.current = i;
                    const a = arrivalsRef.current[ i ];
                    if ( a !== undefined ) fillSource.set( a );
                };
                const onLeave = () =>
                {
                    hoverRef.current = null;
                    fillSource.set( external.get() );
                };
                el.addEventListener( "pointerenter", onEnter );
                el.addEventListener( "pointerleave", onLeave );
                offs.push( () =>
                {
                    el.removeEventListener( "pointerenter", onEnter );
                    el.removeEventListener( "pointerleave", onLeave );
                } );
            } );
            cleanupHoverRef.current = () => offs.forEach( ( off ) => off() );
            setGeo( { d, w: root.offsetWidth, h: root.offsetHeight } );
        };
        measure();
        const ro = new ResizeObserver( measure );
        ro.observe( root );
        window.addEventListener( "resize", measure );
        return () =>
        {
            ro.disconnect();
            window.removeEventListener( "resize", measure );
            cleanupHoverRef.current?.();
        };
    }, [ external, fillSource ] );

    const syncDot = useCallback( () =>
    {
        const track = trackRef.current;
        if ( !track ) return;
        const len = track.getTotalLength();
        if ( !len ) return;
        const p = fill.get();
        const pt = track.getPointAtLength( p * len );
        cx.set( pt.x );
        cy.set( pt.y );
        if ( reduce ) return;

        const arrivals = arrivalsRef.current;
        let idx = -1;
        if ( p > 0.002 )
        {
            for ( let i = arrivals.length - 1; i >= 0; i-- )
            {
                const start =
                    i === arrivals.length - 1 && i > 0
                        ? ( arrivals[ i - 1 ] + arrivals[ i ] ) / 2
                        : arrivals[ i ];
                if ( p >= start )
                {
                    idx = i;
                    break;
                }
            }
        }
        if ( idx !== activeRef.current )
        {
            activeRef.current = idx;
            cardElsRef.current.forEach( ( el, i ) =>
            {
                if ( i === idx ) el.dataset.stepActive = "true";
                else el.removeAttribute( "data-step-active" );
            } );
        }
    }, [ cx, cy, fill, reduce ] );

    useMotionValueEvent( external, "change", ( v ) =>
    {
        if ( hoverRef.current === null ) fillSource.set( v );
    } );
    useMotionValueEvent( fill, "change", syncDot );

    useEffect( () =>
    {
        if ( !geo.d ) return;
        const id = requestAnimationFrame( () =>
        {
            if ( hoverRef.current === null ) fillSource.set( external.get() );
            syncDot();
        } );
        return () => cancelAnimationFrame( id );
    }, [ external, fillSource, geo.d, syncDot ] );

    return (
        <svg
            ref={ svgRef }
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-visible"
            width={ geo.w }
            height={ geo.h }
            viewBox={ `0 0 ${ geo.w } ${ geo.h }` }
            fill="none"
        >
            <path
                ref={ trackRef }
                d={ geo.d }
                className="stroke-line"
                strokeWidth={ 2 }
                strokeDasharray="4 6"
            />
            <motion.path
                d={ geo.d }
                className="stroke-primary"
                strokeWidth={ 2 }
                strokeLinecap="round"
                style={ reduce ? undefined : { pathLength: fill } }
            />
            { !reduce && (
                <motion.circle
                    r={ 5 }
                    cx={ cx }
                    cy={ cy }
                    className="fill-primary"
                    style={ {
                        opacity: dotOpacity,
                        filter: "drop-shadow(0 0 6px var(--primary))",
                    } }
                />
            ) }
        </svg>
    );
}