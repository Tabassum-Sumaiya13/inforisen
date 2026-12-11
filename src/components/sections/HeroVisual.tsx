"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import Image from "next/image";
import
  {
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionValue,
  } from "framer-motion";

const ICONS = [
  { file: "FB2OctDenoiserBeauty_002", label: "Facebook" },
  { file: "IG2OctDenoiserBeauty_002 copy", label: "Instagram" },
  { file: "LK2OctDenoiserBeauty_002 copy", label: "LinkedIn" },
  { file: "SP2OctDenoiserBeauty_002 copy", label: "Spotify" },
  { file: "TEL2OctDenoiserBeauty_002 copy", label: "Telegram" },
  { file: "TKEK2OctDenoiserBeauty_002 copy", label: "TikTok" },
] as const;

const ORBIT_SECONDS = 2.2;
const BOUNCE_SECONDS = 0.5;
const TOTAL_SECONDS = ORBIT_SECONDS + BOUNCE_SECONDS;
const ORBIT_FRACTION = ORBIT_SECONDS / TOTAL_SECONDS;
const STAGGER_SECONDS = .1;

/** Centre of the orange globe inside the 730x754 box, in %. */
const GLOBE_CENTER = { x: 58.32, y: 60.44 } as const;

type Box = { w: number; h: number };

/* ---------- small math helpers ---------- */
const clamp01 = ( v: number ) => Math.min( 1, Math.max( 0, v ) );
const lerp = ( a: number, b: number, t: number ) => a + ( b - a ) * t;
const easeOutQuart = ( v: number ) => 1 - Math.pow( 1 - clamp01( v ), 4 );
const smoothstep = ( from: number, to: number, v: number ) =>
{
  const t = clamp01( ( v - from ) / ( to - from ) );
  return t * t * ( 3 - 2 * t );
};

/** Soft damped bounce after landing: 1 → ~1.08 → ~0.98 → 1. */
function bounceScaleAt ( p: number ): number
{
  if ( p <= ORBIT_FRACTION ) return 1;
  const t = ( p - ORBIT_FRACTION ) / ( 1 - ORBIT_FRACTION );
  return 1 + 0.08 * Math.sin( t * Math.PI * 3 ) * Math.pow( 1 - t, 3 );
}

function useDepth ( mx: MotionValue<number>, my: MotionValue<number>, d: number )
{
  return {
    x: useTransform( mx, ( v ) => v * d ),
    y: useTransform( my, ( v ) => v * d ),
  };
}

/* ---------- orbit item ---------- */
type OrbitItemProps = {
  inView: boolean;
  reduce: boolean;
  delay: number;
  center: { x: number; y: number };
  finalZ: number;
  position: CSSProperties;
  box: RefObject<Box>;
  parallax?: { x: MotionValue<number>; y: MotionValue<number> };
  children: ReactNode;
};

/**
 * Moves only with translate (x/y) + scale. All values are computed once
 * per frame in apply(), so there is no repeated math and no big rotating layers.
 */
function OrbitItem ( {
  inView,
  reduce,
  delay,
  center,
  finalZ,
  position,
  box,
  parallax,
  children,
}: OrbitItemProps )
{
  const x = useMotionValue( 0 );
  const y = useMotionValue( 0 );
  const scale = useMotionValue( reduce ? 1 : 0.22 );
  const opacity = useMotionValue( reduce ? 1 : 0 );
  const zIndex = useMotionValue( reduce ? finalZ : 5 );

  const cx = center.x;
  const cy = center.y;

  useEffect( () =>
  {
    const apply = ( p: number ) =>
    {
      const { w, h } = box.current ?? { w: 730, h: 754 };
      // Final offset of this element from the globe centre (px).
      const dx = ( ( cx - GLOBE_CENTER.x ) / 100 ) * w;
      const dy = ( ( cy - GLOBE_CENTER.y ) / 100 ) * h;
      const r = Math.hypot( dx, dy );
      const a0 = Math.atan2( dy, dx );

      const raw = clamp01( p / ORBIT_FRACTION ); // orbit phase 0→1
      const e = easeOutQuart( raw );
      const k = 0.22 + 0.78 * e; // radius + size grow from behind the globe
      const phi = a0 + ( e - 1 ) * Math.PI * 2; // one clockwise round, ends at a0
      const sin = Math.sin( phi );

      x.set( Math.cos( phi ) * r * k - dx );
      y.set( sin * r * k - dy );

      const depth = 0.75 + 0.25 * clamp01( ( sin + 0.35 ) / 0.7 );
      const settled = raw >= 1 ? 1 : lerp( depth, 1, smoothstep( 0.8, 1, raw ) );
      scale.set( k * settled * bounceScaleAt( p ) );
      opacity.set( clamp01( raw / 0.2 ) );
      zIndex.set( p >= 0.999 ? finalZ : raw < 0.15 || sin < 0 ? 5 : 30 );
    };

    if ( reduce )
    {
      apply( 1 );
      return;
    }
    if ( !inView )
    {
      apply( 0 ); // reset so it plays again on return
      return;
    }
    const controls = animate( 0, 1, {
      duration: TOTAL_SECONDS,
      delay,
      ease: "linear",
      onUpdate: apply,
    } );
    return () => controls.stop();
  }, [ inView, reduce, delay, cx, cy, finalZ, box, x, y, scale, opacity, zIndex ] );

  return (
    <motion.div
      aria-hidden
      className="absolute"
      style={ { ...position, x, y, scale, opacity, zIndex, willChange: "transform, opacity" } }
    >
      <motion.div className="relative h-full w-full" style={ parallax }>
        { children }
      </motion.div>
    </motion.div>
  );
}

/* ---------- hero visual ---------- */
/** Figma hero image: 730 x 754. Every layer is a % of that box. */
export function HeroVisual ()
{
  const reduce = useReducedMotion() ?? false;
  const visualRef = useRef<HTMLDivElement>( null );
  const boxRef = useRef<Box>( { w: 730, h: 754 } );
  const inView = useInView( visualRef, { amount: 0.15 } );
  const shown = reduce || inView;

  // Keep the real box size (used for orbit radius) — stored in a ref, no re-renders.
  useEffect( () =>
  {
    const el = visualRef.current;
    if ( !el ) return;
    const ro = new ResizeObserver( ( [ entry ] ) =>
    {
      const { width, height } = entry.contentRect;
      boxRef.current = { w: width, h: height };
    } );
    ro.observe( el );
    return () => ro.disconnect();
  }, [] );

  // Mouse parallax
  const mx = useMotionValue( 0 );
  const my = useMotionValue( 0 );
  const sx = useSpring( mx, { stiffness: 60, damping: 20 } );
  const sy = useSpring( my, { stiffness: 60, damping: 20 } );

  useEffect( () =>
  {
    if ( reduce || !window.matchMedia( "(pointer: fine)" ).matches ) return;
    const onMove = ( e: PointerEvent ) =>
    {
      mx.set( ( e.clientX / window.innerWidth ) * 2 - 1 );
      my.set( ( e.clientY / window.innerHeight ) * 2 - 1 );
    };
    window.addEventListener( "pointermove", onMove, { passive: true } );
    return () => window.removeEventListener( "pointermove", onMove );
  }, [ reduce, mx, my ] );

  const ringDepth = useDepth( sx, sy, -10 );
  const boardDepth = useDepth( sx, sy, 22 );
  const womanDepth = useDepth( sx, sy, 6 );
  const graphDepth = useDepth( sx, sy, 28 );
  const dockDepth = useDepth( sx, sy, 12 );
  const cardDepth = useDepth( sx, sy, 18 );

  return (
    <div
      ref={ visualRef }
      className="pointer-events-none relative mx-auto aspect-[730/754] w-full max-w-[730px]"
    >
      {/* 1. Orange globe (z 10) */ }
      <motion.div
        aria-hidden
        className="absolute z-10"
        style={ {
          left: "22.88%",
          top: "26.13%",
          width: "70.88%",
          aspectRatio: "1",
          ...( reduce ? {} : ringDepth ),
        } }
      >
        <motion.div
          className="relative h-full w-full"
          initial={ reduce ? false : { opacity: 0, scale: 0.9 } }
          animate={ shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 } }
          transition={ { duration: shown ? 0.9 : 0.15, ease: [ 0.22, 1, 0.36, 1 ] } }
        >
          {/* Cheap glow: gradient instead of blur filter */ }
          <div
            className="absolute -inset-[25%] rounded-full"
            style={ {
              background:
                "radial-gradient(circle, rgba(249,115,22,0.35) 0%, rgba(249,115,22,0.12) 45%, transparent 70%)",
            } }
          />
          <div className="absolute -inset-[10%]">
            <Image
              src="/images/hero/Ellipse glow.svg"
              alt=""
              fill
              unoptimized
              sizes="700px"
              className="object-contain"
            />
          </div>

          <motion.div
            className="relative h-full w-full"
            animate={ reduce ? undefined : { rotate: 360 } }
            transition={ { duration: 48, repeat: Infinity, ease: "linear" } }
          >
            <Image
              src="/images/hero/Vectary texture.png"
              alt=""
              fill
              sizes="520px"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* 2. Dashboard card */ }
      <OrbitItem
        inView={ inView }
        reduce={ reduce }
        delay={ 0 }
        center={ { x: 22.16, y: 69.37 } }
        finalZ={ 15 }
        box={ boxRef }
        parallax={ reduce ? undefined : boardDepth }
        position={ { left: "0%", top: "52.9%", width: "44.31%", aspectRatio: "323.431/248.372" } }
      >
        <Image
          src="/images/hero/white-board-with-yellow-orange-design 1.png"
          alt=""
          fill
          sizes="330px"
          className="object-contain"
        />
      </OrbitItem>

      {/* 3. Girl (z 20) */ }
      <motion.div
        className="absolute z-20"
        style={ {
          left: "24.93%",
          top: "0%",
          width: "69.86%",
          aspectRatio: "510/601",
          ...( reduce ? {} : womanDepth ),
        } }
      >
        <motion.div
          className="relative h-full w-full"
          initial={ reduce ? false : { opacity: 0, y: 56, scale: 0.92 } }
          animate={ shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 56, scale: 0.92 } }
          transition={
            shown
              ? { type: "spring", stiffness: 150, damping: 14, mass: 0.9, delay: reduce ? 0 : 0.55 }
              : { duration: 0 }
          }
        >
          <Image
            src="/images/hero/Character.png"
            alt="Smiling marketer giving thumbs up"
            fill
            priority
            sizes="520px"
            className="object-contain object-top"
          />
        </motion.div>
      </motion.div>

      {/* 4. Bar chart + arrow */ }
      <OrbitItem
        inView={ inView }
        reduce={ reduce }
        delay={ STAGGER_SECONDS }
        center={ { x: 74.45, y: 61.34 } }
        finalZ={ 30 }
        box={ boxRef }
        parallax={ reduce ? undefined : graphDepth }
        position={ { left: "40%", top: "27.98%", width: "68.9%", aspectRatio: "1" } }
      >
        <Image
          src="/images/hero/3d-orange-bar-graph-with-upward-arrow-growth-business-finance-success-progress-positive 1.png"
          alt=""
          fill
          sizes="520px"
          className="object-contain"
        />
      </OrbitItem>

      {/* 5. Logo card */ }
      <OrbitItem
        inView={ inView }
        reduce={ reduce }
        delay={ STAGGER_SECONDS * 2 }
        center={ { x: 59.38, y: 82.63 } }
        finalZ={ 40 }
        box={ boxRef }
        parallax={ reduce ? undefined : cardDepth }
        position={ { pointerEvents: "auto", left: "37.53%", top: "76.66%", width: "43.7%" } }
      >
        <motion.div className="relative" whileHover={ reduce ? undefined : { y: -3, scale: 1.02 } }>
          <div
            aria-hidden
            className="absolute inset-x-[3%] top-1/2 h-[72px] -translate-y-1/2 bg-primary opacity-25 blur-[10px]"
          />
          <div className="relative flex items-center justify-center rounded-[20px] bg-glass px-2 py-2 backdrop-blur-l sm:px-7 sm:py-5">
            <span className="font-inter text-[15px] font-bold sm:text-[28px] md:text-[38px] lg:text-[50px] leading-none tracking-[0.02em] text-[#F7F2F2]">
              Inforisen
            </span>
          </div>
        </motion.div>
      </OrbitItem>

      {/* 6. Social bar (does not orbit) */ }
      <motion.div
        className="pointer-events-auto absolute z-[35]"
        style={ {
          left: "20.82%",
          top: "83.02%",
          width: "74.25%",
          height: "16.98%",
          ...( reduce ? {} : dockDepth ),
        } }
      >
        <motion.div
          className="relative flex h-full w-full items-center justify-between rounded-[20px] bg-glass px-[5.9%]"
          initial={ reduce ? false : { opacity: 0, y: 24 } }
          animate={ shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 } }
          transition={ {
            duration: shown ? 0.6 : 0,
            delay: shown && !reduce ? 1.9 : 0,
            ease: [ 0.22, 1, 0.36, 1 ],
          } }
        >
          { ICONS.map( ( icon, i ) => (
            <motion.div
              key={ icon.file }
              className="relative aspect-square w-[14.76%] cursor-pointer"
              initial={ reduce ? false : { opacity: 0, y: 18, scale: 0.85 } }
              animate={ shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.85 } }
              transition={
                shown
                  ? { delay: reduce ? 0 : 2.0 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }
                  : { duration: 0 }
              }
              whileHover={ reduce ? undefined : { y: -6, scale: 1.08 } }
              whileTap={ reduce ? undefined : { scale: 0.95 } }
            >
              <Image
                src={ `/images/social/${ icon.file }.png` }
                alt={ icon.label }
                fill
                sizes="80px"
                className="object-contain"
              />
            </motion.div>
          ) ) }
        </motion.div>
      </motion.div>
    </div>
  );
}