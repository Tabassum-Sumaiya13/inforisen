"use client";

import { useRef, type CSSProperties } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/cn";

export type GlowVariant = "sides" | "edges" | "center" | "right" | "corners";

type OrbSpec = {
  className: string;
  /** Inline background/filter/opacity. Use this for gradients instead of
   *  Tailwind arbitrary classes, which can silently fail to generate. */
  style?: CSSProperties;
  x: number[];
  y: number[];
  scale: number[];
  duration: number;
};

const VARIANTS: Record<
  GlowVariant,
  { wrapperClass?: string; orbs: OrbSpec[] }
> = {
  // Counter section: two large left/right orange star glows
  sides: {
    wrapperClass: "[[data-theme=light]_&]:opacity-40",
    orbs: [
      {
        className:
          "-left-[160px] top-0 h-[320px] w-[320px] rounded-full bg-radial from-primary/50 via-primary/18 to-transparent blur-3xl lg:h-[680px] lg:w-[660px]",
        x: [0, 240, 80, 0],
        y: [-30, 90, -50, -30],
        scale: [0.9, 1.18, 0.95, 0.9],
        duration: 7.5,
      },
      {
        className:
          "-right-[160px] top-0 h-[320px] w-[320px] rounded-full bg-radial from-primary/50 via-primary/18 to-transparent blur-3xl lg:h-[680px] lg:w-[660px]",
        x: [0, -240, -80, 0],
        y: [40, -80, 50, 40],
        scale: [1.1, 0.88, 1.15, 1.1],
        duration: 8.5,
      },
    ],
  },
  // Advantages / Key Features sections: two 600px edge ellipses
  edges: {
    orbs: [
      {
        className:
          "-left-[130px] bottom-[-120px] size-[300px] rounded-full bg-primary/28 blur-[70px] lg:-left-[260px] lg:bottom-[-220px] lg:size-[600px] lg:blur-[140px] [[data-theme=light]_&]:bg-primary/15",
        x: [0, 220, 60, 0],
        y: [0, -130, -30, 0],
        scale: [0.92, 1.18, 0.96, 0.92],
        duration: 8,
      },
      {
        className:
          "-right-[130px] top-[60px] size-[300px] rounded-full bg-primary/28 blur-[70px] lg:-right-[260px] lg:size-[600px] lg:blur-[140px] [[data-theme=light]_&]:bg-primary/15",
        x: [0, -220, -60, 0],
        y: [0, 120, 30, 0],
        scale: [1.08, 0.9, 1.16, 1.08],
        duration: 9,
      },
    ],
  },
  // KeyPower section glow: two side orbs whose bright edges face the
  // centre with a dark gap between them. Positioning uses margins
  // (-ml/-mt), not translate classes, because Framer Motion's x/y
  // animation would overwrite Tailwind translate utilities. Gradient,
  // blur and opacity live in `style` so nothing depends on Tailwind
  // arbitrary-class generation. The section is `isolate` and its
  // content `relative z-10`; this layer sits at -z-10 behind it.
  center: {
    wrapperClass: "-z-10",
    orbs: [
      // Left glow
      {
        className:
          "absolute left-1/2 top-1/2 -ml-[300px] -mt-[150px] h-[300px] w-[320px] rounded-full pointer-events-none lg:-ml-[900px] lg:-mt-[390px] lg:h-[780px] lg:w-[900px]",
        style: {
          background:
            "radial-gradient(ellipse at 85% 50%, rgba(255,145,70,0.95) 0%, rgba(220,105,35,0.55) 40%, transparent 70%)",
          filter: "blur(90px)",
          opacity: 0.85,
        },
        x: [-40, 25, -15, -40],
        y: [-20, 30, -10, -20],
        scale: [0.96, 1.05, 0.98, 0.96],
        duration: 45,
      },
      // Right glow
      {
        className:
          "absolute left-1/2 top-1/2 ml-0 -mt-[150px] h-[300px] w-[320px] rounded-full pointer-events-none lg:-mt-[390px] lg:h-[780px] lg:w-[900px]",
        style: {
          background:
            "radial-gradient(ellipse at 15% 50%, rgba(255,145,70,0.95) 0%, rgba(220,105,35,0.55) 40%, transparent 70%)",
          filter: "blur(90px)",
          opacity: 0.85,
        },
        x: [40, -25, 15, 40],
        y: [20, -30, 10, 20],
        scale: [0.96, 1.05, 0.98, 0.96],
        duration: 45,
      },
    ],
  },
  // Affiliate section: right-side ambient glow behind illustration
  right: {
    orbs: [
      {
        className:
          "right-0 top-1/2 h-[110%] w-[58%] -translate-y-1/2 rounded-full bg-radial from-primary/22 via-primary/8 to-transparent blur-3xl",
        x: [0, -180, 40, 0],
        y: [-60, 80, -40, -60],
        scale: [0.92, 1.16, 0.96, 0.92],
        duration: 8,
      },
    ],
  },
  // BestProvider section: diagonal top-left and bottom-right glows
  corners: {
    orbs: [
      {
        className:
          "-left-[18%] top-0 h-[58%] w-[58%] rounded-full bg-radial from-primary/28 via-primary/10 to-transparent blur-3xl",
        x: [0, 220, 60, 0],
        y: [0, 140, -40, 0],
        scale: [0.92, 1.16, 0.96, 0.92],
        duration: 8.5,
      },
      {
        className:
          "-right-[18%] bottom-0 h-[58%] w-[58%] rounded-full bg-radial from-primary/24 via-primary/8 to-transparent blur-3xl",
        x: [0, -220, -60, 0],
        y: [0, -140, 40, 0],
        scale: [1.08, 0.9, 1.14, 1.08],
        duration: 9.5,
      },
    ],
  },
};

export function MovingOrangeGlow({
  variant,
  className,
}: {
  variant: GlowVariant;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [-42, 42]);

  const spec = VARIANTS[variant];

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        spec.wrapperClass,
        className,
      )}
    >
      <motion.div
        className="relative size-full"
        style={reduce ? undefined : { y: scrollY }}
      >
        {spec.orbs.map((orb, i) => (
          <motion.span
            key={i}
            className={cn("absolute will-change-transform", orb.className)}
            style={orb.style}
            animate={
              reduce
                ? undefined
                : {
                    x: orb.x,
                    y: orb.y,
                    scale: orb.scale,
                  }
            }
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
