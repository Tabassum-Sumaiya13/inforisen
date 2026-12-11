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
import type { KeyPowerItem } from "@/data/key-power";
import { Spotlight } from "@/components/motion/Spotlight";
import {
  EASE_OUT_EXPO,
  REVEAL_DURATION,
  REVEAL_Y,
  SCROLL_SPRING,
  STAGGER_DELAY,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { KeyPowerCard } from "./KeyPowerCard";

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

function ScrollStackCard({
  item,
  index,
  progress,
  useRowStack,
  reduce,
}: {
  item: KeyPowerItem;
  index: number;
  progress: MotionValue<number>;
  useRowStack: boolean;
  reduce: boolean | null;
}) {
  const row = Math.floor(index / 3);
  const col = index % 3;

  // Row-by-row scroll windows with left-to-right column stagger
  const start = row * 0.24 + col * 0.045;
  const end = Math.min(1, start + 0.22);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.94, 1]);
  const y = useTransform(progress, [start, end], [52 + row * 10, 0]);

  return (
    <motion.li
      style={
        useRowStack
          ? { opacity, y, scale, transformOrigin: "50% 80%" }
          : undefined
      }
      initial={
        useRowStack || reduce
          ? false
          : { opacity: 0, y: REVEAL_Y, scale: 0.96 }
      }
      whileInView={
        useRowStack ? undefined : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={useRowStack ? undefined : VIEWPORT_ONCE}
      transition={{
        duration: REVEAL_DURATION,
        delay: (index % 2) * STAGGER_DELAY,
        ease: EASE_OUT_EXPO,
      }}
      className="h-full will-change-transform"
    >
      <Spotlight className="h-full rounded-[20px]">
        <KeyPowerCard item={item} inverted={index % 3 === 1} />
      </Spotlight>
    </motion.li>
  );
}

export function KeyPowerGrid({
  items,
}: {
  items: readonly KeyPowerItem[];
}) {
  const gridRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const isLg = useLg();
  const useRowStack = isLg && !reduce;

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 90%", "end 62%"],
  });
  const progress = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <ul
      ref={gridRef}
      className="grid w-full gap-[30px] md:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((item, i) => (
        <ScrollStackCard
          key={item.id}
          item={item}
          index={i}
          progress={progress}
          useRowStack={useRowStack}
          reduce={reduce}
        />
      ))}
    </ul>
  );
}
