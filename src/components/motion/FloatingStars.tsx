"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Star } from "lucide-react";

export type StarSpec = {
  size: number;
  left: number;
  top: number;
};

type FloatingStarsProps = {
  stars: readonly StarSpec[];
  canvasWidth?: number;
  canvasHeight?: number;
};

export function FloatingStars({
  stars,
  canvasWidth = 1920,
  canvasHeight = 395,
}: FloatingStarsProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const parallaxX = useTransform(sx, (v) => v * 18);
  const parallaxY = useTransform(sy, (v) => v * 12);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const section = ref.current?.parentElement;
    if (!section) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, reduce]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <motion.div
        className="relative size-full"
        style={reduce ? undefined : { x: parallaxX, y: parallaxY }}
      >
        {stars.map((s, i) => {
          const driftX = (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 6);
          const driftY = (i % 3 === 0 ? -1 : 1) * (8 + (i % 4) * 4);
          return (
            <motion.div
              key={i}
              className="absolute will-change-transform"
              style={{
                width: s.size,
                height: s.size,
                left: `${(s.left / canvasWidth) * 100}%`,
                top: `${(s.top / canvasHeight) * 100}%`,
              }}
              animate={
                reduce
                  ? undefined
                  : {
                      x: [0, driftX, -driftX * 0.6, 0],
                      y: [0, driftY, -driftY * 0.7, 0],
                      rotate: [0, i % 2 === 0 ? 18 : -18, 0],
                      scale: [0.85, 1.18, 0.9, 0.85],
                      opacity: [0.35, 0.85, 0.45, 0.35],
                    }
              }
              transition={{
                duration: 6.5 + (i % 4) * 1.4,
                delay: i * 0.45,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Star className="size-full fill-primary text-primary" />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
