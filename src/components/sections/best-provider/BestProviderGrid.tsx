"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { CountryProvider } from "@/data/countries";
import {
  EASE_OUT_EXPO,
  REVEAL_DURATION,
  REVEAL_Y,
  SCROLL_SPRING,
  STAGGER_DELAY,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";
import { CountryCard } from "./CountryCard";

const COLS = "xl:grid-cols-[minmax(0,597px)_minmax(80px,1fr)_minmax(0,597px)]";
const ROWS = [
  "xl:row-start-1",
  "xl:row-start-2",
  "xl:row-start-3",
  "xl:row-start-4",
];
const STEP = 184;
const FIRST = 101;
const XL = "(min-width: 1280px)";

function useXl() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(XL);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(XL).matches,
    () => false,
  );
}

function SyncedCountryBox({
  item,
  index,
  total,
  progress,
  useTimelineSync,
  reduce,
}: {
  item: CountryProvider;
  index: number;
  total: number;
  progress: MotionValue<number>;
  useTimelineSync: boolean;
  reduce: boolean | null;
}) {
  const side = index % 2 === 0 ? "left" : "right";
  const threshold = total > 1 ? index / (total - 1) : 0;
  const start = index === 0 ? -0.15 : Math.max(0, threshold - 0.16);
  const end = index === 0 ? 0.04 : Math.min(1, threshold + 0.02);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(
    progress,
    [start, end],
    [side === "left" ? -32 : 32, 0],
  );
  const scale = useTransform(progress, [start, end], [0.95, 1]);

  return (
    <motion.div
      className={cn(
        "xl:self-start",
        side === "left" ? "xl:col-start-1" : "xl:col-start-3",
        ROWS[index],
      )}
      style={useTimelineSync ? { opacity, x, scale } : undefined}
      initial={
        useTimelineSync || reduce ? false : { opacity: 0, y: REVEAL_Y }
      }
      whileInView={useTimelineSync ? undefined : { opacity: 1, y: 0 }}
      viewport={useTimelineSync ? undefined : VIEWPORT_ONCE}
      transition={{
        duration: REVEAL_DURATION,
        delay: index * STAGGER_DELAY,
        ease: EASE_OUT_EXPO,
      }}
    >
      <CountryCard item={item} side={side} />
    </motion.div>
  );
}

function TimelineNode({
  index,
  total,
  progress,
  top,
  reduce,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  top: number;
  reduce: boolean | null;
}) {
  const threshold = total > 1 ? index / (total - 1) : 0;
  const start = index === 0 ? -0.15 : Math.max(0, threshold - 0.16);
  const end = index === 0 ? 0.04 : Math.min(1, threshold + 0.02);

  const scale = useTransform(progress, [start, end], [0.35, 1]);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const lineScale = useTransform(progress, [start, end], [0, 1]);

  return (
    <span>
      <motion.span
        className={cn(
          "absolute h-0 w-[calc(50%-24px)] border-t border-dotted border-primary/70",
          index % 2 === 0
            ? "right-1/2 origin-right"
            : "left-1/2 origin-left",
        )}
        style={reduce ? { top } : { top, scaleX: lineScale, opacity }}
      />
      <motion.span
        className="absolute left-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffc38a,var(--primary)_60%)] shadow-[0_0_18px_5px_color-mix(in_srgb,var(--primary)_65%,transparent)]"
        style={reduce ? { top } : { top, scale, opacity }}
      />
    </span>
  );
}

export function BestProviderGrid({
  items,
}: {
  items: readonly CountryProvider[];
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const isXl = useXl();
  const useTimelineSync = isXl && !reduce;

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 78%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, SCROLL_SPRING);
  const lineHeight = STEP * (items.length - 1);

  return (
    <div
      ref={gridRef}
      className={cn(
        "relative grid gap-6 xl:gap-0 xl:pb-[18px] xl:grid-rows-[repeat(4,184px)]",
        COLS,
      )}
    >
      {items.map((item, i) => (
        <SyncedCountryBox
          key={item.id}
          item={item}
          index={i}
          total={items.length}
          progress={progress}
          useTimelineSync={useTimelineSync}
          reduce={reduce}
        />
      ))}

      {/* Scroll-linked center line, balls, and dotted connectors (xl only) */}
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 hidden xl:grid", COLS)}
      >
        <div className="relative col-start-2">
          <span
            className="absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-line/40"
            style={{ top: FIRST, height: lineHeight }}
          />
          <motion.span
            className="absolute left-1/2 w-2 origin-top -translate-x-1/2 rounded-full bg-primary/45 blur-[7px]"
            style={{
              top: FIRST,
              height: lineHeight,
              scaleY: reduce ? 1 : progress,
            }}
          />
          <motion.span
            className="absolute left-1/2 w-0.5 origin-top -translate-x-1/2 rounded-full bg-primary shadow-[0_0_12px_2px_color-mix(in_srgb,var(--primary)_75%,transparent)]"
            style={{
              top: FIRST,
              height: lineHeight,
              scaleY: reduce ? 1 : progress,
            }}
          />

          {items.map((item, i) => (
            <TimelineNode
              key={item.id}
              index={i}
              total={items.length}
              progress={progress}
              top={FIRST + i * STEP}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
