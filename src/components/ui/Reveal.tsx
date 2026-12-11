"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  EASE_OUT_EXPO,
  REVEAL_DURATION,
  REVEAL_Y,
  VIEWPORT_ONCE,
} from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/** Fade + slide up when it enters the screen. Plays once. */
export function Reveal({
  children,
  delay = 0,
  y = REVEAL_Y,
  className,
}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: REVEAL_DURATION, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
