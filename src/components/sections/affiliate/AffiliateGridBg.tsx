"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const VIEW_W = 1920;
const VIEW_H = 674;
const CELL = 52;

function readPrimaryColor(): string {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim();
  return raw || "#ff8a3d";
}

/**
 * Animated waving grid background for the Affiliate section,
 * matching the Figma grid while undulating organically like WaveLinesBg
 * and fading smoothly at the edges into adjacent sections.
 */
export function AffiliateGridBg() {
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

    const pointer = { x: 960, y: 337, strength: 0 };
    const targetPointer = { x: 960, y: 337, active: false };

    const getTransform = () => {
      const scale = Math.max(width / VIEW_W, height / VIEW_H);
      const offsetX = (width - VIEW_W * scale) / 2;
      const offsetY = (height - VIEW_H * scale) / 2;
      return { scale, offsetX, offsetY };
    };

    const displace = (x: number, y: number, t: number): [number, number] => {
      if (reduce) return [x, y];

      const waveX = Math.sin(t * 0.95 + y * 0.0045 - x * 0.0012) * 10;
      const waveY = Math.cos(t * 1.05 - x * 0.0032 + y * 0.0015) * 12;

      let px = 0;
      let py = 0;
      if (pointer.strength > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distSq = dx * dx + dy * dy;
        const radius = 260;
        if (distSq < radius * radius) {
          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / radius;
          const push = falloff * falloff * pointer.strength * 22;
          px = (dx / (dist + 1)) * push;
          py = (dy / (dist + 1)) * push;
        }
      }

      return [x + waveX + px, y + waveY + py];
    };

    const startX = 240;
    const endX = 1680;
    const startY = 20;
    const endY = 660;
    const cols = Math.floor((endX - startX) / CELL);
    const rows = Math.floor((endY - startY) / CELL);

    const drawFrame = (now: number) => {
      const t = now * 0.001;
      const { scale, offsetX, offsetY } = getTransform();

      pointer.x += (targetPointer.x - pointer.x) * 0.12;
      pointer.y += (targetPointer.y - pointer.y) * 0.12;
      const goal = targetPointer.active ? 1 : 0;
      pointer.strength += (goal - pointer.strength) * 0.08;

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

      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";

      const baseAlpha = isLight ? 0.16 : 0.12;

      // Vertical grid lines waving smoothly
      for (let c = 0; c <= cols; c++) {
        const gx = startX + c * CELL;
        ctx.beginPath();
        for (let step = 0; step <= 14; step++) {
          const gy = startY + ((endY - startY) * step) / 14;
          const [dx, dy] = displace(gx, gy, t);
          if (step === 0) ctx.moveTo(dx, dy);
          else ctx.lineTo(dx, dy);
        }
        ctx.globalAlpha = baseAlpha;
        ctx.setLineDash([]);
        ctx.stroke();

        // Flowing vertical light pulse on selected columns
        if (!reduce && c % 5 === 2) {
          ctx.save();
          ctx.globalAlpha = isLight ? 0.35 : 0.42;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([90, 560]);
          ctx.lineDashOffset = -(t * (95 + (c % 3) * 20) + c * 65);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Horizontal grid lines waving smoothly
      for (let r = 0; r <= rows; r++) {
        const gy = startY + r * CELL;
        ctx.beginPath();
        for (let step = 0; step <= 22; step++) {
          const gx = startX + ((endX - startX) * step) / 22;
          const [dx, dy] = displace(gx, gy, t);
          if (step === 0) ctx.moveTo(dx, dy);
          else ctx.lineTo(dx, dy);
        }
        ctx.globalAlpha = baseAlpha;
        ctx.setLineDash([]);
        ctx.stroke();

        // Flowing horizontal light pulse on selected rows
        if (!reduce && r % 4 === 1) {
          ctx.save();
          ctx.globalAlpha = isLight ? 0.35 : 0.42;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([140, 1100]);
          ctx.lineDashOffset = -(t * (140 + (r % 3) * 24) + r * 110);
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
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_78%_76%_at_55%_50%,black_30%,transparent_88%)]"
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
