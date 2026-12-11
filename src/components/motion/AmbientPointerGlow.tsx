"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CursorTrail } from "./CursorTrail";

export function AmbientPointerGlow() {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);

  // Pointer coordinates (viewport space) for background ambient illumination
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const auraX = useSpring(mx, { stiffness: 95, damping: 24, mass: 0.6 });
  const auraY = useSpring(my, { stiffness: 95, damping: 24, mass: 0.6 });

  // Subtle scroll-linked drift for ambient edge glows
  const { scrollYProgress } = useScroll();
  const leftOrbY = useTransform(scrollYProgress, [0, 1], ["-6%", "18%"]);
  const rightOrbY = useTransform(scrollYProgress, [0, 1], ["12%", "-16%"]);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const syncPointer = () => setFinePointer(mq.matches);
    syncPointer();
    mq.addEventListener("change", syncPointer);

    if (!mq.matches || reduce) {
      return () => mq.removeEventListener("change", syncPointer);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      mq.removeEventListener("change", syncPointer);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my, reduce]);

  return (
    <>
      {/* Whole-page ambient glow + pointer illumination layer */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden mix-blend-screen [[data-theme=light]_&]:mix-blend-normal"
      >
        {/* Top-left ambient drifting orb */}
        <motion.div
          className="absolute -left-24 top-[12%] h-[240px] w-[240px] rounded-full bg-radial from-primary/14 via-primary-deep/5 to-transparent blur-3xl lg:-left-48 lg:h-[520px] lg:w-[520px] [[data-theme=light]_&]:from-primary/10"
          style={reduce ? undefined : { y: leftOrbY }}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 36, -16, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Bottom-right ambient drifting orb */}
        <motion.div
          className="absolute -right-24 bottom-[10%] h-[260px] w-[260px] rounded-full bg-radial from-primary-deep/14 via-primary/5 to-transparent blur-3xl lg:-right-48 lg:h-[560px] lg:w-[560px] [[data-theme=light]_&]:from-primary/10"
          style={reduce ? undefined : { y: rightOrbY }}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, -40, 20, 0],
                  scale: [1.04, 0.95, 1.1, 1.04],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Smooth pointer-following spotlight glow */}
        {finePointer && !reduce && (
          <motion.div
            className="absolute left-0 top-0 -ml-[260px] -mt-[260px] h-[520px] w-[520px] rounded-full bg-radial from-primary/16 via-primary-deep/6 to-transparent blur-3xl will-change-transform [[data-theme=light]_&]:from-primary/10 [[data-theme=light]_&]:via-primary/4"
            style={{ x: auraX, y: auraY }}
            animate={{ opacity: visible ? 1 : 0 }}
            transition={{ opacity: { duration: 0.3 } }}
          />
        )}
      </div>

      {/* Theme-aware tapered comet dot-trail cursor */}
      <CursorTrail />
    </>
  );
}
