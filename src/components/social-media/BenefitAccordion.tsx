"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/cn";
import type { BenefitItem } from "@/data/social-media";

type BenefitAccordionProps = {
  items: readonly BenefitItem[];
  defaultOpenId?: string;
};

export function BenefitAccordion({
  items,
  defaultOpenId,
}: BenefitAccordionProps) {
  const reduce = useReducedMotion();
  const scopeId = useId();
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? items[0]?.id ?? null,
  );

  return (
    <div className="flex w-full flex-col gap-1">
      {items.map((item) => {
        const open = item.id === openId;
        const panelId = `benefit-panel-${scopeId}-${item.id}`;
        const btnId = `benefit-btn-${scopeId}-${item.id}`;

        return (
          <motion.div
            key={item.id}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setOpenId(item.id);
              }
            }}
            whileHover={reduce || open ? undefined : { x: 4 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className={cn(
              "group relative overflow-hidden px-5 transition-colors duration-300 sm:px-8",
              open
                ? "rounded-2xl bg-linear-to-br from-primary to-primary-deep text-white shadow-[0_18px_40px_-16px_color-mix(in_srgb,var(--primary)_55%,transparent)]"
                : "rounded-xl border-b border-line text-light hover:border-primary/70 hover:bg-glass",
            )}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left text-lg font-semibold leading-normal sm:text-xl"
              >
                <span>{item.title}</span>
                <motion.span
                  aria-hidden
                  animate={reduce ? undefined : { rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110",
                    open ? "bg-white text-primary" : "bg-primary text-white",
                  )}
                >
                  {open ? <Minus size={16} /> : <Plus size={16} />}
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-sm font-medium leading-normal">
                    {item.text}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
