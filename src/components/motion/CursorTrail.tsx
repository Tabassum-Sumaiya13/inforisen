"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const HIDE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, label, [data-trail-hide]';

const TRAIL_LIFE = 0.18; // seconds for tail to catch up to dot

type Rgb = [number, number, number];
type Palette = { tail: Rgb; mid: Rgb; head: Rgb };

function parseCssColor(value: string, fallback: Rgb): Rgb {
  const v = value.trim();
  if (v.startsWith("#")) {
    const hex = v.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split("")
            .map((c) => c + c)
            .join("")
        : hex;
    if (full.length === 6) {
      return [
        parseInt(full.slice(0, 2), 16),
        parseInt(full.slice(2, 4), 16),
        parseInt(full.slice(4, 6), 16),
      ];
    }
  }
  const rgbMatch = v.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  return fallback;
}

function readThemePalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  const isLight = document.documentElement.dataset.theme === "light";

  const primary = parseCssColor(styles.getPropertyValue("--primary"), [255, 138, 61]);
  const deep = parseCssColor(styles.getPropertyValue("--primary-deep"), [254, 101, 17]);
  const light = parseCssColor(styles.getPropertyValue("--light"), isLight ? [35, 31, 32] : [247, 242, 242]);

  return isLight
    ? { tail: primary, mid: deep, head: light }
    : { tail: deep, mid: primary, head: light };
}

function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function rgba([r, g, b]: Rgb, a: number) {
  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
}

export function CursorTrail() {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let palette = readThemePalette();
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const target = { x: -200, y: -200 };
    const head = { x: -200, y: -200 };
    const points: { x: number; y: number; age: number }[] = [];

    let hasPointer = false;
    let hiddenOnElement = false;
    let dotScale = 0;
    let targetScale = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const wake = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smoothly converge head toward pointer and dotScale toward targetScale
      const follow = 1 - Math.exp(-32 * dt);
      head.x += (target.x - head.x) * follow;
      head.y += (target.y - head.y) * follow;

      const scaleFollow = 1 - Math.exp(-16 * dt);
      dotScale += (targetScale - dotScale) * scaleFollow;

      // Age existing trail points and push current head position
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += dt;
        if (points[i].age >= TRAIL_LIFE) {
          points.splice(i, 1);
        }
      }

      const last = points[points.length - 1];
      if (!last || Math.hypot(head.x - last.x, head.y - last.y) > 0.5) {
        points.push({ x: head.x, y: head.y, age: 0 });
      }

      ctx.clearRect(0, 0, width, height);

      if (dotScale > 0.01 && hasPointer) {
        // Draw tapered comet ribbon from tail -> head
        const n = points.length;
        if (n >= 2) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (let i = 0; i < n - 1; i++) {
            const p0 = points[i];
            const p1 = points[i + 1];
            const t = (i + 1) / (n - 1);
            const life = Math.max(0, 1 - p1.age / TRAIL_LIFE);
            const strength = t * life;
            if (strength <= 0.01) continue;

            const color =
              t < 0.55
                ? mixRgb(palette.tail, palette.mid, t / 0.55)
                : mixRgb(palette.mid, palette.head, (t - 0.55) / 0.45);

            ctx.strokeStyle = rgba(color, Math.pow(strength, 1.45) * 0.9 * dotScale);
            ctx.lineWidth = Math.max(0.6, t * 4.2 * dotScale);
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }

        // Soft theme-colored glow halo around leading dot
        const glowRadius = 15 * dotScale;
        const glow = ctx.createRadialGradient(
          head.x,
          head.y,
          0,
          head.x,
          head.y,
          glowRadius,
        );
        glow.addColorStop(0, rgba(palette.mid, 0.5 * dotScale));
        glow.addColorStop(0.5, rgba(palette.tail, 0.2 * dotScale));
        glow.addColorStop(1, rgba(palette.tail, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(head.x, head.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp leading comet dot
        ctx.fillStyle = rgba(palette.head, dotScale);
        ctx.beginPath();
        ctx.arc(head.x, head.y, 4.2 * dotScale, 0, Math.PI * 2);
        ctx.fill();
      }

      const moving =
        Math.abs(target.x - head.x) > 0.2 ||
        Math.abs(target.y - head.y) > 0.2 ||
        Math.abs(targetScale - dotScale) > 0.01 ||
        points.length > 1;

      if (moving) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!hasPointer) {
        hasPointer = true;
        head.x = e.clientX;
        head.y = e.clientY;
        points.length = 0;
        points.push({ x: head.x, y: head.y, age: 0 });
      }
      target.x = e.clientX;
      target.y = e.clientY;

      const el = e.target as Element | null;
      hiddenOnElement = Boolean(el?.closest(HIDE_SELECTOR));
      targetScale = hiddenOnElement ? 0 : 1;
      wake();
    };

    const onLeave = () => {
      hasPointer = false;
      targetScale = 0;
      wake();
    };

    const themeObserver = new MutationObserver(() => {
      palette = readThemePalette();
      wake();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onMediaChange = () => {
      if (!mq.matches) {
        hasPointer = false;
        targetScale = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    mq.addEventListener("change", onMediaChange);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      mq.removeEventListener("change", onMediaChange);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] size-full"
    />
  );
}
