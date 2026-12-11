"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Shared cross-section wrapper for Affiliate + WhyChoose so the Figma
 * radial sunburst rays originating in WhyChoose flow seamlessly upward
 * into Affiliate without a hard horizontal section cut.
 */
export function AffiliateWhyFlow({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const sx = useSpring(nx, { stiffness: 45, damping: 20 });
  const sy = useSpring(ny, { stiffness: 45, damping: 20 });
  const pointerX = useTransform(sx, (v) => v * 28);
  const pointerY = useTransform(sy, (v) => v * 16);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });
  const scrollShift = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    nx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    ny.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  function onPointerLeave() {
    nx.set(0);
    ny.set(0);
  }

  return (
    <div
      ref={wrapperRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative overflow-hidden bg-page"
    >
      {/* Continuous upward radial rays spanning WhyChoose -> Affiliate */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -top-[22%] bottom-0 [mask-image:linear-gradient(to_bottom,transparent_0%,black_28%,black_94%,transparent_100%)] [[data-theme=light]_&]:hidden"
        style={
          reduce ? undefined : { x: pointerX, y: pointerY, translateY: scrollShift }
        }
      >
        <motion.div
          className="relative h-full w-full origin-[50%_72%]"
          animate={
            reduce
              ? undefined
              : {
                  scale: [1.04, 1.11, 1.04],
                  rotate: [-2.5, 2.5, -2.5],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/images/why-choose/Bg-gradient.svg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom opacity-95"
          />
        </motion.div>
      </motion.div>

      {/* Light theme soft continuous warm flow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_75%,color-mix(in_srgb,var(--primary)_14%,transparent),transparent_75%)] [[data-theme=light]_&]:block"
      />

      {/* Blend the top edge into the black section above (SocialMedia):
          the rays image is already part-visible at the wrapper top, so
          without this fade it ends in a hard horizontal seam. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[220px] bg-gradient-to-b from-page via-page/55 to-transparent lg:h-[280px]"
      />

      <div className="relative">{children}</div>
    </div>
  );
}
