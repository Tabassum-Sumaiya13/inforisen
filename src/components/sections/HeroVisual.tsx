"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ICONS = [
  { file: "FB2OctDenoiserBeauty_002", label: "Facebook" },
  { file: "IG2OctDenoiserBeauty_002 copy", label: "Instagram" },
  { file: "LK2OctDenoiserBeauty_002 copy", label: "LinkedIn" },
  { file: "SP2OctDenoiserBeauty_002 copy", label: "Spotify" },
  { file: "TEL2OctDenoiserBeauty_002 copy", label: "Telegram" },
  { file: "TKEK2OctDenoiserBeauty_002 copy", label: "TikTok" },
] as const;

/** Figma hero-image: 730 x 754. Every layer is a % of that box. No clipping (group-4 is 795 wide). */
export function HeroVisual ()
{
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-[730/754] w-full max-w-[730px]">
      {/* 1. orange glow */ }
      <div
        aria-hidden
        className="absolute"
        style={ { left: "22.88%", top: "26.53%", width: "69.99%", aspectRatio: "1" } }
      >
        <div className="absolute -inset-[15.46%]">
          <Image src="/images/hero/Ellipse glow.svg" alt="" fill unoptimized sizes="700px" />
        </div>
      </div>

      {/* 2. ring */ }
      <div
        aria-hidden
        className="absolute"
        style={ { left: "22.47%", top: "26.13%", width: "70.82%", aspectRatio: "1" } }
      >
        <Image src="/images/hero/Vectary texture.png" alt="" fill sizes="520px" className="object-contain" />
      </div>

      {/* 3. whiteboard */ }
      <motion.div
        aria-hidden
        className="absolute"
        style={ { left: "0%", top: "52.9%", width: "44.31%", aspectRatio: "323.431/248.372" } }
        animate={ reduce ? undefined : { y: [ 0, 10, 0 ] } }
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

      {/* 4. woman */ }
      <div
        className="absolute"
        style={ { left: "24.93%", top: "0%", width: "69.86%", aspectRatio: "510/601" } }
      >
        <Image
          src="/images/hero/Character.png"
          alt="Smiling marketer giving thumbs up"
          fill
          priority
          sizes="520px"
          className="object-contain object-top"
        />
      </div>

      {/* 5. bar graph */ }
      <motion.div
        aria-hidden
        className="absolute"
        style={ { left: "40%", top: "27.98%", width: "68.9%", aspectRatio: "1" } }
        animate={ reduce ? undefined : { y: [ 0, -14, 0 ] } }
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

      {/* 6. social bar (542 x 128 at 152, 626) */ }
      <div
        className="absolute flex items-center justify-between rounded-[20px] bg-glass px-[5.9%]"
        style={ { left: "20.82%", top: "83.02%", width: "74.25%", height: "16.98%" } }
      >
        { ICONS.map( ( icon, i ) => (
          <motion.div
            key={ icon.file }
            className="relative aspect-square w-[14.76%]"
            initial={ reduce ? false : { opacity: 0, y: 16 } }
            animate={ { opacity: 1, y: 0 } }
            transition={ { delay: 0.5 + i * 0.08, duration: 0.4 } }
            whileHover={ reduce ? undefined : { y: -4 } }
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
      </div>

      {/* 7. logo card (319 x 68 at 274, 578) + glow */ }
      <div className="absolute" style={ { left: "37.53%", top: "76.66%", width: "43.7%" } }>
        <div
          aria-hidden
          className="absolute inset-x-[3%] top-1/2 h-[72px] -translate-y-1/2 bg-primary opacity-20 blur-[10px]"
        />
        <div className="relative flex items-center justify-center rounded-[20px] bg-glass px-7 py-5 backdrop-blur-md">
          <span className="font-inter text-[28px] font-bold leading-none tracking-[0.02em] text-[#F7F2F2]">
            Inforisen
          </span>
        </div>
      </div>
    </div>
  );
}