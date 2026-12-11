"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type WhyChooseStageProps = {
  children: ReactNode;
};

export function WhyChooseStage({ children }: WhyChooseStageProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Pixel coordinates inside section for movable cursor spotlight glow
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const sgx = useSpring(gx, { stiffness: 75, damping: 22 });
  const sgy = useSpring(gy, { stiffness: 75, damping: 22 });
  const glowOpacity = useMotionValue(0);
  const sGlowOpacity = useSpring(glowOpacity, { stiffness: 90, damping: 24 });

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    gx.set(relX - rect.width / 2);
    gy.set(relY - rect.height / 2);
    glowOpacity.set(1);
  }

  function onPointerLeave() {
    gx.set(0);
    gy.set(0);
    glowOpacity.set(0);
  }

  return (
    <section
      ref={sectionRef}
      id="why-choose"
      aria-labelledby="why-choose-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex items-center overflow-x-clip bg-transparent py-16 lg:min-h-[600px] lg:py-20"
    >
      {/* Movable ambient animated glow orbs + cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 inset-x-0 bottom-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_100%)]"
      >
        <motion.div
          className="absolute left-[18%] top-[20%] h-[220px] w-[300px] rounded-full bg-radial from-primary/25 lg:h-[360px] lg:w-[520px] via-primary-deep/10 to-transparent blur-3xl [[data-theme=light]_&]:opacity-65"
          animate={
            reduce
              ? undefined
              : {
                  x: ["-8%", "16%", "-4%", "-8%"],
                  y: ["-6%", "14%", "4%", "-6%"],
                  scale: [1, 1.15, 0.96, 1],
                }
          }
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[8%] right-[14%] h-[200px] w-[290px] rounded-full bg-radial from-primary-deep/20 lg:h-[340px] lg:w-[500px] via-primary/10 to-transparent blur-3xl [[data-theme=light]_&]:opacity-60"
          animate={
            reduce
              ? undefined
              : {
                  x: ["6%", "-18%", "10%", "6%"],
                  y: ["8%", "-12%", "6%", "8%"],
                  scale: [1.05, 0.94, 1.12, 1.05],
                }
          }
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        />

        {!reduce && (
          <motion.div
            className="absolute left-1/2 top-1/2 h-[220px] w-[320px] -translate-x-1/2 lg:h-[380px] lg:w-[580px] -translate-y-1/2 rounded-full bg-radial from-primary/30 via-primary-deep/12 to-transparent blur-3xl will-change-transform [[data-theme=light]_&]:from-primary/20"
            style={{
              x: sgx,
              y: sgy,
              opacity: sGlowOpacity,
            }}
          />
        )}
      </div>

      {children}
    </section>
  );
}
