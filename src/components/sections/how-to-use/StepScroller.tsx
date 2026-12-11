"use client";

import {
  createContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { StepPath } from "@/components/motion/StepPath";
import { SCROLL_SPRING } from "@/lib/motion";

export type StepProgressValue = {
  progress: MotionValue<number>;
  arrivals: number[];
};
export const StepProgressContext = createContext<StepProgressValue | null>(null);

const TOP = 100; // space under the fixed header
const HOLD = 0.88; // finish at 88%, leaving a brief pause before unpinning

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

export function StepScroller({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const pinned = useLg() && !reduce;
  const trackRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const overflow = useRef(0);
  const [arrivals, setArrivals] = useState<number[]>([]);

  // Camera stays steady until sticky locks at TOP, then slides any vertical overflow
  const { scrollYProgress: pinP } = useScroll({
    target: trackRef,
    offset: ["start 100px", "end end"],
  });
  const cameraProgress = useSpring(
    useTransform(pinP, (v) => Math.min(1, v / HOLD)),
    SCROLL_SPRING,
  );
  const y = useTransform(cameraProgress, (p) => -p * overflow.current);

  // Line + card appearance starts as the section enters view (start 70%) so
  // Card I is already crisp and the line is flowing when sticky locks
  const { scrollYProgress: pinnedLineRaw } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 95%"],
  });
  const { scrollYProgress: flowRaw } = useScroll({
    target: cameraRef,
    offset: ["start 78%", "end 62%"],
  });

  const pinnedLine = useSpring(
    useTransform(pinnedLineRaw, (v) => Math.min(1, v / 0.9)),
    SCROLL_SPRING,
  );
  const flowLine = useSpring(flowRaw, SCROLL_SPRING);
  const progress = pinned ? pinnedLine : flowLine;

  useEffect(() => {
    const el = cameraRef.current;
    if (!el) return;
    const measure = () => {
      overflow.current = Math.max(
        0,
        el.offsetHeight - (window.innerHeight - TOP - 32),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      className={pinned ? "relative h-[280vh] w-full" : "relative w-full"}
    >
      <div
        className={pinned ? "sticky w-full" : "w-full"}
        style={
          pinned
            ? { top: TOP, height: `calc(100vh - ${TOP}px)` }
            : undefined
        }
      >
        <motion.div
          ref={cameraRef}
          className="relative w-full"
          style={pinned ? { y } : undefined}
        >
          <StepPath progress={progress} onArrivals={setArrivals} />
          <StepProgressContext.Provider value={{ progress, arrivals }}>
            {children}
          </StepProgressContext.Provider>
        </motion.div>
      </div>
    </div>
  );
}
