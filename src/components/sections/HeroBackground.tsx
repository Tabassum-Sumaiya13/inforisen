"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Transition,
} from "framer-motion";

const AMBIENT_DEG_PER_SEC = 3.2;

/**
 * Heartbeat (lub-dub) rhythm shared by the glow behind the earth and the
 * orange arch, so both throb together:
 * strong beat -> partial relax -> weaker beat -> long rest (2s cycle).
 */
const HEARTBEAT_TIMES = [0, 0.08, 0.16, 0.26, 0.36, 1] as const;

const HEARTBEAT_TRANSITION: Transition = {
  duration: 2,
  repeat: Infinity,
  times: [...HEARTBEAT_TIMES],
  ease: ["easeOut", "easeIn", "easeOut", "easeInOut", "linear"],
};

function getAngleDeg(cx: number, cy: number, x: number, y: number) {
  return Math.atan2(y - cy, x - cx) * (180 / Math.PI);
}

function normalizeDelta(delta: number) {
  return ((delta + 540) % 360) - 180;
}

export function HeroBackground() {
  const reduce = useReducedMotion();
  const globeRef = useRef<HTMLDivElement>(null);

  const rawAngle = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollTarget = useTransform(scrollY, [0, 1000], [0, 45]);
  const scrollSpin = useSpring(scrollTarget, { stiffness: 90, damping: 24 });
  const totalAngle = useTransform(
    [rawAngle, scrollSpin],
    ([a, s]: number[]) => a + (reduce ? 0 : s),
  );

  const drag = useRef({
    active: false,
    pendingTouch: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastAngle: 0,
    lastTime: 0,
    velocity: 0,
  });

  useAnimationFrame((_, deltaMs) => {
    const d = drag.current;
    if (d.active) return;

    const dt = Math.min(deltaMs, 64) / 1000;
    if (dt <= 0) return;

    if (reduce) {
      d.velocity = 0;
      return;
    }

    if (Math.abs(d.velocity) > 0.05) {
      d.velocity *= Math.exp(-3.5 * dt);
    } else {
      d.velocity = 0;
    }

    rawAngle.set(rawAngle.get() + (AMBIENT_DEG_PER_SEC + d.velocity) * dt);
  });

  function getGlobeCenter() {
    const el = globeRef.current;
    if (!el) return { cx: window.innerWidth / 2, cy: window.innerHeight * 0.85 };
    const r = el.getBoundingClientRect();
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;

    const { cx, cy } = getGlobeCenter();
    const angle = getAngleDeg(cx, cy, e.clientX, e.clientY);
    const isMouse = e.pointerType === "mouse";

    drag.current = {
      active: isMouse,
      pendingTouch: !isMouse,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastAngle: angle,
      lastTime: performance.now(),
      velocity: 0,
    };

    if (isMouse) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (d.pointerId !== e.pointerId) return;

    if (d.pendingTouch) {
      const dx = Math.abs(e.clientX - d.startX);
      const dy = Math.abs(e.clientY - d.startY);
      if (dx < 8 && dy < 8) return;
      if (dy > dx) {
        d.pendingTouch = false;
        d.pointerId = -1;
        return;
      }
      d.pendingTouch = false;
      d.active = true;
      const { cx, cy } = getGlobeCenter();
      d.lastAngle = getAngleDeg(cx, cy, e.clientX, e.clientY);
      d.lastTime = performance.now();
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    if (!d.active) return;

    const { cx, cy } = getGlobeCenter();
    const angle = getAngleDeg(cx, cy, e.clientX, e.clientY);
    const delta = normalizeDelta(angle - d.lastAngle);
    const now = performance.now();
    const dt = Math.max((now - d.lastTime) / 1000, 0.008);

    rawAngle.set(rawAngle.get() + delta);
    d.velocity = Math.max(-240, Math.min(240, delta / dt));
    d.lastAngle = angle;
    d.lastTime = now;
  }

  function endDrag(e: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (d.pointerId !== e.pointerId) return;
    d.active = false;
    d.pendingTouch = false;
    d.pointerId = -1;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }

  return (
    <div
      aria-hidden
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="pointer-events-auto absolute inset-0 mx-auto max-w-[1920px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing [[data-theme=light]_&]:hidden"
    >
      {/* 1920x953 Figma stage replicating object-cover object-top */}
      <div className="pointer-events-none absolute left-1/2 top-0 aspect-[1920/953] min-h-full min-w-full -translate-x-1/2">
        {/* Background glow behind the earth (heartbeat pulse; earth rotates above it) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[87.6%] aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,138,61,0.38)_0%,rgba(255,138,61,0.14)_42%,transparent_70%)] blur-[12px] lg:blur-[24px]"
          animate={
            reduce
              ? undefined
              : {
                  opacity: [0.72, 1, 0.82, 1, 0.72, 0.72],
                  scale: [1, 1.05, 1.015, 1.05, 1, 1],
                }
          }
          transition={HEARTBEAT_TRANSITION}
        />

        {/* 1. Rotateable Earth dotted vector centered at (960, 834.969) */}
        <motion.div
          ref={globeRef}
          className="absolute will-change-transform"
          style={{
            left: "16.8229%",
            top: "20.7732%",
            width: "66.3542%",
            aspectRatio: "1 / 1",
            rotate: totalAngle,
            transformOrigin: "50% 50%",
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/hero/hero-earth.svg"
            alt=""
            fill
            unoptimized
            priority
            draggable={false}
            sizes="(min-width: 1920px) 1274px, 67vw"
            className="pointer-events-none select-none object-contain"
          />
        </motion.div>

        {/* 2. Glowing orange arch + top vignette (feathered edges in the SVG,
            heartbeat-synced with the glow behind the earth) */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          animate={reduce ? undefined : { opacity: [0.9, 1, 0.95, 1, 0.9, 0.9] }}
          transition={HEARTBEAT_TRANSITION}
        >
          <Image
            src="/images/hero/hero-bg-arch.svg"
            alt=""
            fill
            unoptimized
            priority
            draggable={false}
            sizes="(min-width: 1920px) 1920px, 100vw"
            className="pointer-events-none select-none object-cover"
          />
        </motion.div>

        {/* 3. Bottom fade into GlobalGrowth */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-[43%] via-surface/85 via-[82%] to-page" />
      </div>
    </div>
  );
}
