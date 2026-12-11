"use client";

import { useEffect } from "react";
import Image from "next/image";
import
{
  motion,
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

function useDepth ( mx: MotionValue<number>, my: MotionValue<number>, d: number )
{
  return {
    x: useTransform( mx, ( v ) => v * d ),
    y: useTransform( my, ( v ) => v * d ),
  };
}

/** Figma hero-image: 730 x 754. Every layer is a % of that box. No clipping (group-4 is 795 wide). */
export function HeroVisual ()
{
  const reduce = useReducedMotion();

  // Mouse parallax tracking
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

  // Parallax depth values per layer
  const glowDepth = useDepth( sx, sy, 8 );
  const ringDepth = useDepth( sx, sy, -10 );
  const boardDepth = useDepth( sx, sy, 22 );
  const womanDepth = useDepth( sx, sy, 6 );
  const graphDepth = useDepth( sx, sy, 28 );
  const dockDepth = useDepth( sx, sy, 12 );
  const cardDepth = useDepth( sx, sy, 18 );

  return (
    <div className="pointer-events-none relative mx-auto aspect-[730/754] w-full max-w-[730px]">
      {/* 1 & 2. Unified Glowing Orange Orbit (glow + spinning ring locked together) */ }
      <motion.div
        aria-hidden
        className="absolute"
        style={ {
          left: "22.88%",
          top: "26.13%",
          width: "70.88%",
          aspectRatio: "1",
          ...( reduce ? {} : ringDepth ),
        } }
        initial={ reduce ? false : { opacity: 0, scale: 0.9 } }
        animate={ { opacity: 1, scale: 1 } }
        transition={ { duration: 0.9, ease: [ 0.22, 1, 0.36, 1 ] } }
      >
        {/* Soft radial orange glow matched directly behind the ring */ }
        <div className="pointer-events-none absolute -inset-[18%] rounded-full bg-orange-500/35 blur-2xl" />
        <div className="pointer-events-none absolute -inset-[10%]">
          <Image
            src="/images/hero/Ellipse glow.svg"
            alt=""
            fill
            unoptimized
            sizes="700px"
            className="object-contain"
          />
        </div>

        {/* Spinning orbit ring */ }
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

      {/* 3. whiteboard — entrance slide + float + parallax */ }
      <motion.div
        aria-hidden
        className="absolute"
        style={ {
          left: "0%",
          top: "52.9%",
          width: "44.31%",
          aspectRatio: "323.431/248.372",
          ...( reduce ? {} : boardDepth ),
        } }
        initial={ reduce ? false : { opacity: 0, x: -32, y: 16 } }
        animate={ { opacity: 1, x: 0, y: 0 } }
        transition={ { duration: 0.7, delay: 0.15, ease: [ 0.22, 1, 0.36, 1 ] } }
      >
        <motion.div
          className="relative h-full w-full"
          animate={ reduce ? undefined : { y: [ 0, 10, 0 ], rotate: [ 0, -1.5, 0 ] } }
          transition={ { duration: 6, repeat: Infinity, ease: "easeInOut" } }
        >
          <Image
            src="/images/hero/white-board-with-yellow-orange-design 1.png"
            alt=""
            fill
            sizes="330px"
            className="object-contain"
          />
        </motion.div>
      </motion.div>

      {/* 4. woman — hero entrance rise + subtle parallax */ }
      <motion.div
        className="absolute"
        style={ {
          left: "24.93%",
          top: "0%",
          width: "69.86%",
          aspectRatio: "510/601",
          ...( reduce ? {} : womanDepth ),
        } }
        initial={ reduce ? false : { opacity: 0, y: 28, scale: 0.97 } }
        animate={ { opacity: 1, y: 0, scale: 1 } }
        transition={ { duration: 0.75, delay: 0.1, ease: [ 0.22, 1, 0.36, 1 ] } }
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

      {/* 5. bar graph — entrance rise + float + deep parallax */ }
      <motion.div
        aria-hidden
        className="absolute"
        style={ {
          left: "40%",
          top: "27.98%",
          width: "68.9%",
          aspectRatio: "1",
          ...( reduce ? {} : graphDepth ),
        } }
        initial={ reduce ? false : { opacity: 0, x: 28, y: 24 } }
        animate={ { opacity: 1, x: 0, y: 0 } }
        transition={ { duration: 0.75, delay: 0.25, ease: [ 0.22, 1, 0.36, 1 ] } }
      >
        <motion.div
          className="relative h-full w-full"
          animate={ reduce ? undefined : { y: [ 0, -14, 0 ], rotate: [ 0, 1.5, 0 ] } }
          transition={ { duration: 5, repeat: Infinity, ease: "easeInOut" } }
        >
          <Image
            src="/images/hero/3d-orange-bar-graph-with-upward-arrow-growth-business-finance-success-progress-positive 1.png"
            alt=""
            fill
            sizes="520px"
            className="object-contain"
          />
        </motion.div>
      </motion.div>

      {/* 6. social bar (542 x 128 at 152, 626) */ }
      <motion.div
        className="pointer-events-auto absolute flex items-center justify-between rounded-[20px] bg-glass px-[5.9%]"
        style={ {
          left: "20.82%",
          top: "83.02%",
          width: "74.25%",
          height: "16.98%",
          ...( reduce ? {} : dockDepth ),
        } }
        initial={ reduce ? false : { opacity: 0, y: 24 } }
        animate={ { opacity: 1, y: 0 } }
        transition={ { duration: 0.6, delay: 0.35, ease: [ 0.22, 1, 0.36, 1 ] } }
      >
        { ICONS.map( ( icon, i ) => (
          <motion.div
            key={ icon.file }
            className="relative aspect-square w-[14.76%] cursor-pointer"
            initial={ reduce ? false : { opacity: 0, y: 18, scale: 0.85 } }
            animate={ { opacity: 1, y: 0, scale: 1 } }
            transition={ {
              delay: 0.45 + i * 0.07,
              type: "spring",
              stiffness: 260,
              damping: 18,
            } }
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

      {/* 7. logo card (319 x 68 at 274, 578) + glow */ }
      <motion.div
        className="pointer-events-auto absolute"
        style={ {
          left: "37.53%",
          top: "76.66%",
          width: "43.7%",
          ...( reduce ? {} : cardDepth ),
        } }
        initial={ reduce ? false : { opacity: 0, y: 20, scale: 0.92 } }
        animate={ { opacity: 1, y: 0, scale: 1 } }
        transition={ { duration: 0.65, delay: 0.4, ease: [ 0.22, 1, 0.36, 1 ] } }
        whileHover={ reduce ? undefined : { y: -3, scale: 1.02 } }
      >
        <motion.div
          aria-hidden
          className="absolute inset-x-[3%] top-1/2 h-[72px] -translate-y-1/2 bg-primary opacity-20 blur-[10px]"
          animate={ reduce ? undefined : { opacity: [ 0.18, 0.35, 0.18 ], scale: [ 0.98, 1.04, 0.98 ] } }
          transition={ { duration: 3.5, repeat: Infinity, ease: "easeInOut" } }
        />
        <div className="relative flex items-center justify-center rounded-[20px] bg-glass px-7 py-5 backdrop-blur-l">
          <span className="font-inter text-[50px] font-bold leading-none tracking-[0.02em] text-[#F7F2F2]">
            Inforisen
          </span>
        </div>
      </motion.div>
    </div>
  );
}