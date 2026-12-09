import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-line bg-surface px-4 py-1.5",
        "text-xs font-semibold tracking-[0.15em] text-primary",
        className,
      )}
      {...props}
    />
  );
}
