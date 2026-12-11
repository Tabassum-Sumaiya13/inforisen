"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/cn";
import type { PaymentLogo } from "@/data/payment-gateways";

const COLS = { 7: "lg:grid-cols-7", 8: "lg:grid-cols-8" } as const;

type GatewayGridProps = {
  label: string;
  logos: PaymentLogo[];
  cols: keyof typeof COLS;
};

export function GatewayGrid({ label, logos, cols }: GatewayGridProps) {
  const reduce = useReducedMotion();

  const containerVariants: Variants | undefined = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
      };
  const itemVariants: Variants | undefined = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 18, scale: 0.96 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <motion.ul
      aria-label={label}
      variants={containerVariants}
      initial={reduce ? undefined : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={VIEWPORT_ONCE}
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-x-3 lg:gap-y-10",
        COLS[cols],
      )}
    >
      {logos.map((l) => (
        <motion.li
          key={l.id}
          variants={itemVariants}
          className="group card-hover relative h-20 overflow-hidden rounded-xl border border-line bg-page lg:h-[100px]"
        >
          {/* texture: dark theme only */}
          <Image
            src="/images/payment-methods/logos/card-bg.png"
            alt=""
            aria-hidden
            fill
            sizes="180px"
            className="object-cover opacity-60 transition-opacity duration-300 group-hover:opacity-100 [[data-theme=light]_&]:hidden"
          />
          <Image
            src={l.src}
            alt={l.name}
            fill
            unoptimized={l.src.endsWith(".svg")}
            sizes="(min-width:1024px) 180px, 25vw"
            className="relative object-contain p-5 transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        </motion.li>
      ))}
    </motion.ul>
  );
}
