"use client";

import type { ReactNode } from "react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Testimonial } from "@/data/client-feedback";
import { Container } from "@/components/ui/Container";
import { SCROLL_SPRING } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { TestimonialCard } from "./TestimonialCard";

const TICKS = [1, 2, 3, 4, 5].map((n) => (n / 6) * 100);
const LG = "(min-width: 1024px)";

function useLg() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(LG);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(LG).matches,
    () => false,
  );
}

/**
 * Sticky scroll-pinned testimonial carousel on desktop:
 * vertical page scroll locks the section in place until the cards glide
 * horizontally across all comments and the gradient progress bar completes 0 -> 100%.
 * On mobile/tablet or reduced-motion, falls back to standard horizontal swipe.
 */
export function FeedbackSlider({
  items,
  label,
  heading,
}: {
  items: Testimonial[];
  label: string;
  heading: ReactNode;
}) {
  const reduce = useReducedMotion();
  const isLg = useLg();
  const pinned = isLg && !reduce;

  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const [percent, setPercent] = useState(0);
  const [maxShift, setMaxShift] = useState(0);

  // Desktop: vertical scroll progress across the 300vh sticky track
  const { scrollYProgress: rawPin } = useScroll({
    target: trackRef,
    offset: ["start 88px", "end end"],
  });
  const mappedPin = useTransform(rawPin, [0, 0.05, 0.9, 1], [0, 0, 1, 1]);
  const pinProgress = useSpring(mappedPin, SCROLL_SPRING);

  // Mobile/reduced-motion: native horizontal scroll progress
  const mobileProgress = useMotionValue(0);
  const activeProgress = pinned ? pinProgress : mobileProgress;

  const x = useTransform(pinProgress, (p) => -p * maxShift);
  const fillWidth = useTransform(
    activeProgress,
    (p) => `calc((100% - 20px) * ${p} + 10px)`,
  );
  const knobLeft = useTransform(
    activeProgress,
    (p) => `calc((100% - 20px) * ${p})`,
  );

  // Measure horizontal travel distance when pinned
  useEffect(() => {
    const vp = viewportRef.current;
    const row = rowRef.current;
    if (!vp || !row) return;

    const measure = () => {
      setMaxShift(Math.max(0, row.scrollWidth - vp.clientWidth));
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    ro.observe(row);
    return () => ro.disconnect();
  }, [pinned]);

  useMotionValueEvent(pinProgress, "change", (v) => {
    if (!pinned) return;
    setPercent(Math.round(Math.max(0, Math.min(1, v)) * 100));
  });

  const syncMobileScroll = useCallback(() => {
    if (pinned) return;
    const vp = viewportRef.current;
    if (!vp) return;
    const max = vp.scrollWidth - vp.clientWidth;
    const ratio = max > 0 ? Math.max(0, Math.min(1, vp.scrollLeft / max)) : 0;
    mobileProgress.set(ratio);
    setPercent(Math.round(ratio * 100));
  }, [mobileProgress, pinned]);

  return (
    <div
      ref={trackRef}
      className={cn("relative w-full", pinned ? "h-[300vh]" : "py-10")}
    >
      <div
        className={cn(
          // Compact gaps on desktop: heading + cards + progress must fit
          // inside the pinned viewport (100dvh - 88px) on short laptops,
          // otherwise justify-center + fixed height clips top and bottom.
          "flex flex-col justify-center gap-10 lg:gap-8",
          // min-h (not fixed h + overflow-hidden) so content taller than
          // a short viewport grows the box instead of being cut off.
          pinned && "sticky top-[88px] min-h-[calc(100dvh-88px)]",
        )}
      >
        {heading}

        <div
          ref={viewportRef}
          role="group"
          aria-roledescription="carousel"
          aria-label={label}
          onScroll={syncMobileScroll}
          className={cn(
            "w-full [scrollbar-width:none] lg:[mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] [&::-webkit-scrollbar]:hidden",
            pinned ? "overflow-hidden" : "overflow-x-auto",
          )}
        >
          <motion.div
            ref={rowRef}
            style={pinned ? { x } : undefined}
            className="flex w-max gap-[30px] px-5 lg:px-[18vw]"
          >
            {items.map((item) => (
              <TestimonialCard key={item.id} {...item} />
            ))}
          </motion.div>
        </div>

        <Container>
          <div
            role="progressbar"
            aria-label="Testimonials horizontal scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="pointer-events-none relative h-5"
          >
            {/* Base track */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-glass"
            />

            {/* Glowing gradient progress fill driven by scroll */}
            <motion.div
              aria-hidden
              className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-linear-to-r from-emerald-300 via-amber-200 to-primary shadow-[0_0_14px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
              style={{ width: fillWidth }}
            />

            {/* Track segment ticks */}
            {TICKS.map((left) => (
              <span
                key={left}
                aria-hidden
                className="absolute top-0.5 h-[18px] w-px bg-light/40"
                style={{ left: `${left}%` }}
              />
            ))}

            {/* Glowing gradient ring indicator */}
            <motion.span
              aria-hidden
              className="absolute top-0 z-10 size-5 rounded-full bg-linear-to-br from-indigo-400 via-purple-400 to-primary p-[2.5px] shadow-[0_0_12px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
              style={{ left: knobLeft }}
            >
              <span className="block size-full rounded-full bg-page" />
            </motion.span>
          </div>
        </Container>
      </div>
    </div>
  );
}
