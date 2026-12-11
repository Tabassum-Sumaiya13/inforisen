"use client";

import type { PointerEvent } from "react";
import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Star } from "lucide-react";
import type { ReviewPlatform, StripeVariant } from "@/data/why-choose";
import { cn } from "@/lib/cn";

const STRIPE_POSITION: Record<
  StripeVariant,
  { wrapper: string; angle: number; mask: string; delay: number }
> = {
  left: {
    wrapper: "-bottom-12 -left-4 h-[215px] w-[240px]",
    angle: 42,
    mask: "[mask-image:radial-gradient(ellipse_at_bottom_left,black_28%,transparent_76%)]",
    delay: 0,
  },
  center: {
    wrapper: "-bottom-6 left-1/2 h-[175px] w-[200px] -translate-x-1/2",
    angle: 0,
    mask: "[mask-image:radial-gradient(ellipse_at_bottom,black_28%,transparent_74%)]",
    delay: 0.9,
  },
  right: {
    wrapper: "-bottom-12 -right-4 h-[215px] w-[240px]",
    angle: -42,
    mask: "[mask-image:radial-gradient(ellipse_at_bottom_right,black_28%,transparent_76%)]",
    delay: 1.8,
  },
};

export function ReviewCard({
  name,
  logo,
  width,
  height,
  rating,
  stripeVariant,
}: ReviewPlatform) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const px = useMotionValue(50);
  const py = useMotionValue(50);
  const spx = useSpring(px, { stiffness: 160, damping: 24 });
  const spy = useSpring(py, { stiffness: 160, damping: 24 });
  const cardSpotlight = useMotionTemplate`radial-gradient(240px circle at ${spx}% ${spy}%, color-mix(in srgb, var(--primary) 22%, transparent), transparent 72%)`;

  const stripe = STRIPE_POSITION[stripeVariant];

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width) * 100);
    py.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <article
      ref={cardRef}
      onPointerMove={onPointerMove}
      className="group relative flex h-[245px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] border border-line/80 bg-glass backdrop-blur-md transition-[transform,border-color,box-shadow] duration-300 hover:border-primary/90 hover:shadow-[0_22px_50px_-20px_color-mix(in_srgb,var(--primary)_45%,transparent)] motion-safe:hover:-translate-y-1"
    >
      {/* Top glass edge highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-5 top-0 z-10 h-px bg-linear-to-r from-transparent via-glass-shine to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Interactive hover spotlight */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: cardSpotlight }}
        />
      )}

      {/* Glowed color stripes aligned radially like Figma */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-0 overflow-hidden",
          stripe.mask,
        )}
      >
        <motion.div
          className={cn(
            "absolute flex items-end justify-center gap-3",
            stripe.wrapper,
          )}
          style={{ rotate: stripe.angle }}
          animate={
            reduce
              ? undefined
              : {
                  opacity: [0.68, 0.96, 0.68],
                  y: [0, -6, 0],
                }
          }
          transition={{
            duration: 5.5,
            delay: stripe.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Ambient glow cushion behind the stripes */}
          <span className="absolute inset-x-4 bottom-0 h-28 rounded-full bg-primary/30 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
          {/* Left soft orange ray */}
          <span className="relative h-[82%] w-3 rounded-full bg-linear-to-t from-primary/80 via-primary-deep/45 to-transparent blur-[5px]" />
          {/* Core bright warm-cream/orange ray */}
          <span className="relative h-full w-4 rounded-full bg-linear-to-t from-glass-shine via-primary/85 to-transparent blur-[3px] transition-transform duration-500 group-hover:scale-y-105" />
          {/* Secondary warm ray */}
          <span className="relative h-[90%] w-2.5 rounded-full bg-linear-to-t from-primary-deep/75 via-primary/50 to-transparent blur-[4px]" />
          {/* Right trailing peach-gold ray */}
          <span className="relative h-[74%] w-3.5 rounded-full bg-linear-to-t from-glass-shine/80 via-primary/55 to-transparent blur-[5px]" />
        </motion.div>
      </div>

      {/* Foreground platform logo & rating */}
      <Image
        src={logo}
        alt={name}
        width={width}
        height={height}
        className="relative z-10 h-auto max-h-[75px] w-auto max-w-[217px]"
      />
      <div
        role="img"
        aria-label={`${rating} out of 5 stars on ${name}`}
        className="relative z-10 flex gap-1"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            aria-hidden
            size={28}
            className={i < rating ? "fill-primary text-primary" : "text-line"}
          />
        ))}
      </div>
    </article>
  );
}
