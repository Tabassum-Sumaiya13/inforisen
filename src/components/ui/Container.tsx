import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** 1400px content box (1464 minus 2 x 32px padding). Gives 260px sides at 1920px. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1464px] px-5 md:px-8", className)}
      {...props}
    />
  );
}
