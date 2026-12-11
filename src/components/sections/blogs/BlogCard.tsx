"use client";

import type { PointerEvent } from "react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

type BlogCardProps = {
  post: BlogPost;
  index: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function BlogCard({ post, index }: BlogCardProps) {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  // Subtle 3D perspective tilt + cursor spotlight on the image frame
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);

  const rotateX = useSpring(rx, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 20 });
  const smx = useSpring(mx, { stiffness: 160, damping: 24 });
  const smy = useSpring(my, { stiffness: 160, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${smx}% ${smy}%, color-mix(in srgb, var(--primary) 28%, transparent), transparent 72%)`;

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mx.set(px * 100);
    my.set(py * 100);
    ry.set((px - 0.5) * 6);
    rx.set(-(py - 0.5) * 6);
  }

  function onPointerLeave() {
    rx.set(0);
    ry.set(0);
  }

  const baseDelay = index * 0.14;

  return (
    <motion.article
      initial={
        reduce
          ? false
          : {
              opacity: 0,
              y: 44,
              scale: 0.94,
              rotateX: 10,
              rotateY: (index - 1) * -4,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
      }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay: baseDelay, ease: EASE }}
      style={reduce ? undefined : { transformPerspective: 1000 }}
      className="group flex flex-col gap-6 transition-transform duration-300 motion-safe:hover:-translate-y-1.5"
    >
      {/* Image frame with clip-unfold appearance, 3D tilt, and light sweep */}
      <motion.div
        ref={frameRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={
          reduce
            ? undefined
            : { rotateX, rotateY, transformPerspective: 900 }
        }
        className="relative aspect-[446/326] overflow-hidden rounded-[20px] ring-1 ring-inset ring-line/40 transition-[box-shadow,ring-color] duration-300 group-hover:shadow-[0_24px_48px_-20px_color-mix(in_srgb,var(--primary)_42%,transparent)] group-hover:ring-primary/60"
      >
        <motion.div
          className="relative h-full w-full"
          initial={
            reduce
              ? false
              : {
                  clipPath: "inset(16% 0% 0% 0% round 20px)",
                  scale: 1.12,
                }
          }
          whileInView={{
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            scale: 1,
          }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: baseDelay + 0.05, ease: EASE }}
        >
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width:1024px) 446px, (min-width:768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />
        </motion.div>

        {/* Pointer-tracked warm glow overlay */}
        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}

        {/* Diagonal glass sheen sweep on hover */}
        {!reduce && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-glass-shine/45 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
          />
        )}

        {/* Category pill spring pop-in */}
        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.75, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 20,
            delay: baseDelay + 0.28,
          }}
          className="absolute bottom-4 right-4 rounded-3xl bg-light px-3 py-1 text-xs font-medium text-primary shadow-sm transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105"
        >
          {post.category}
        </motion.span>
      </motion.div>

      {/* Staggered editorial copy */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: baseDelay + 0.16, ease: EASE }}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-primary">{post.date}</p>
            <h3 className="text-xl font-semibold leading-[1.5] text-light transition-colors duration-300 group-hover:text-primary">
              {post.title}
            </h3>
          </div>
          <p className="line-clamp-3 text-sm leading-normal text-body">
            {post.excerpt}
          </p>
        </div>

        <Link
          href={post.href}
          className="group/link relative inline-flex w-fit items-center gap-2 text-base font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span>Read More</span>
          <ArrowUpRight
            size={16}
            aria-hidden
            className="transition-transform duration-300 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
          <span
            aria-hidden
            className="absolute -bottom-1 inset-x-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover/link:scale-x-100 group-hover:scale-x-100"
          />
        </Link>
      </motion.div>
    </motion.article>
  );
}
