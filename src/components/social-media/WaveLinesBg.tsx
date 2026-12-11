"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { WAVE_PATHS } from "@/data/social-media-waves";

type CubicSeg = [number, number, number, number, number, number];
type ParsedCurve = { start: [number, number]; segs: CubicSeg[] };

const VIEW_W = 1920;
const VIEW_H = 932;
const STREAM_INDICES = new Set([1, 5, 9, 13, 17, 21]);

function parseCurve(d: string): ParsedCurve {
  const tokens = d.match(/[MC]|-?\d+(?:\.\d+)?/g) ?? [];
  let i = 0;
  let start: [number, number] = [0, 0];
  const segs: CubicSeg[] = [];

  while (i < tokens.length) {
    const tok = tokens[i++];
    if (tok === "M") {
      start = [Number(tokens[i++]), Number(tokens[i++])];
    } else if (tok === "C") {
      while (i + 5 < tokens.length && tokens[i] !== "M" && tokens[i] !== "C") {
        segs.push([
          Number(tokens[i++]),
          Number(tokens[i++]),
          Number(tokens[i++]),
          Number(tokens[i++]),
          Number(tokens[i++]),
          Number(tokens[i++]),
        ]);
      }
    }
  }
  return { start, segs };
}

const PARSED_CURVES: ParsedCurve[] = WAVE_PATHS.map(parseCurve);

function readPrimaryColor(): string {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim();
  return raw || "#ff8a3d";
}

export function WaveLinesBg() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(rootRef, { margin: "120px" });

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    const section = root?.parentElement;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let primaryColor = readPrimaryColor();
    let isLight = document.documentElement.dataset.theme === "light";
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = root.clientWidth || window.innerWidth;
    let height = root.clientHeight || VIEW_H;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = root.clientWidth || window.innerWidth;
      height = root.clientHeight || VIEW_H;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };
    resize();

    // Pointer in 1920x932 wave coordinates for interactive silk ripple
    const pointer = { x: 960, y: 466, active: false, strength: 0 };
    const targetPointer = { x: 960, y: 466, active: false };

    const getTransform = () => {
      const scale = Math.max(width / VIEW_W, height / VIEW_H);
      const offsetX = (width - VIEW_W * scale) / 2;
      const offsetY = (height - VIEW_H * scale) / 2;
      return { scale, offsetX, offsetY };
    };

    const displace = (
      x: number,
      y: number,
      idx: number,
      t: number,
    ): [number, number] => {
      if (reduce) return [x, y];

      // Multi-harmonic traveling wave across the entire section
      const waveY1 = Math.sin(t * 1.15 - x * 0.0025 + idx * 0.26) * 44;
      const waveY2 = Math.cos(t * 0.78 + x * 0.0017 - idx * 0.19) * 26;
      const swellY = Math.sin(t * 0.55 + idx * 0.14) * 22;
      const waveX = Math.cos(t * 0.85 - y * 0.0032 + idx * 0.21) * 18;

      let pxOffset = 0;
      let pyOffset = 0;
      if (pointer.strength > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distSq = dx * dx + dy * dy;
        const radius = 320;
        if (distSq < radius * radius) {
          const falloff = 1 - Math.sqrt(distSq) / radius;
          const ripple = Math.sin(t * 3.5 - Math.sqrt(distSq) * 0.02) * 16 + 38;
          const push = falloff * falloff * pointer.strength * ripple;
          pyOffset = (dy >= 0 ? 1 : -1) * push;
          pxOffset = (dx / (Math.sqrt(distSq) + 1)) * push * 0.35;
        }
      }

      return [x + waveX + pxOffset, y + waveY1 + waveY2 + swellY + pyOffset];
    };

    const drawFrame = (now: number) => {
      const t = now * 0.001;
      const { scale, offsetX, offsetY } = getTransform();

      // Smooth pointer interpolation
      pointer.x += (targetPointer.x - pointer.x) * 0.12;
      pointer.y += (targetPointer.y - pointer.y) * 0.12;
      const goalStrength = targetPointer.active ? 1 : 0;
      pointer.strength += (goalStrength - pointer.strength) * 0.08;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(
        dpr * scale,
        0,
        0,
        dpr * scale,
        dpr * offsetX,
        dpr * offsetY,
      );

      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const baseAlpha = isLight ? 0.24 : 0.16;

      for (let idx = 0; idx < PARSED_CURVES.length; idx++) {
        const curve = PARSED_CURVES[idx];
        const [sx, sy] = displace(curve.start[0], curve.start[1], idx, t);

        ctx.beginPath();
        ctx.moveTo(sx, sy);

        for (let s = 0; s < curve.segs.length; s++) {
          const [c1x, c1y, c2x, c2y, ex, ey] = curve.segs[s];
          const [dc1x, dc1y] = displace(c1x, c1y, idx, t);
          const [dc2x, dc2y] = displace(c2x, c2y, idx, t);
          const [dex, dey] = displace(ex, ey, idx, t);
          ctx.bezierCurveTo(dc1x, dc1y, dc2x, dc2y, dex, dey);
        }

        // Base flowing wave line
        ctx.setLineDash([]);
        ctx.globalAlpha = baseAlpha;
        ctx.strokeStyle = primaryColor;
        ctx.stroke();

        // Traveling luminous pulse along selected wave curves
        if (!reduce && STREAM_INDICES.has(idx)) {
          ctx.save();
          ctx.globalAlpha = isLight ? 0.45 : 0.55;
          ctx.lineWidth = 2.4;
          ctx.setLineDash([200, 1450]);
          ctx.lineDashOffset = -(t * (180 + (idx % 5) * 26) + idx * 140);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    };

    let rafId = 0;
    const loop = (now: number) => {
      drawFrame(now);
      if (!reduce && inView) {
        rafId = requestAnimationFrame(loop);
      }
    };

    if (reduce || !inView) {
      drawFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      const { scale, offsetX, offsetY } = getTransform();
      targetPointer.x = (e.clientX - rect.left - offsetX) / scale;
      targetPointer.y = (e.clientY - rect.top - offsetY) / scale;
      targetPointer.active = true;
    };

    const onLeave = () => {
      targetPointer.active = false;
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce || !inView) drawFrame(performance.now());
    });
    ro.observe(root);

    const themeObserver = new MutationObserver(() => {
      primaryColor = readPrimaryColor();
      isLight = document.documentElement.dataset.theme === "light";
      if (reduce || !inView) drawFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      themeObserver.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [inView, reduce]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
