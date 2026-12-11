import { cn } from "@/lib/cn";
import type { CountryProvider } from "@/data/countries";

type CountryCardProps = { item: CountryProvider; side: "left" | "right" };

export function CountryCard({ item, side }: CountryCardProps) {
  const isLeft = side === "left";

  return (
    <article className="group relative">
      {/* Wide glowing side half-border bracket facing the center timeline (xl only) */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-y-10 hidden w-[310px] transition duration-300 xl:block",
          isLeft
            ? "-right-8 rounded-r-[28px] border-y-2 border-r-2 border-primary/80 [mask-image:linear-gradient(to_right,transparent,black_38%)] group-hover:border-primary"
            : "-left-8 rounded-l-[28px] border-y-2 border-l-2 border-primary/80 [mask-image:linear-gradient(to_left,transparent,black_38%)] group-hover:border-primary",
          "[filter:drop-shadow(0_0_12px_color-mix(in_srgb,var(--primary)_70%,transparent))]",
          "group-hover:[filter:drop-shadow(0_0_18px_color-mix(in_srgb,var(--primary)_95%,transparent))]",
        )}
      />

      {/* Soft outer bloom on the side half-border */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-y-10 hidden w-[310px] opacity-65 blur-[7px] transition-opacity duration-300 group-hover:opacity-100 xl:block",
          isLeft
            ? "-right-8 rounded-r-[28px] border-y-[3px] border-r-[3px] border-primary/70 [mask-image:linear-gradient(to_right,transparent,black_40%)]"
            : "-left-8 rounded-l-[28px] border-y-[3px] border-l-[3px] border-primary/70 [mask-image:linear-gradient(to_left,transparent,black_40%)]",
        )}
      />

      <div className="relative flex min-h-[202px] flex-col gap-2 rounded-lg border border-line/60 bg-linear-to-br from-glass to-transparent p-6 transition-[border-color,box-shadow] duration-300 group-hover:border-primary/50 group-hover:shadow-[0_18px_42px_-18px_color-mix(in_srgb,var(--primary)_35%,transparent)] sm:p-10">
        <h3 className="text-xl font-semibold leading-normal text-primary">
          {item.title}
        </h3>
        <p className="text-sm leading-normal text-light">{item.text}</p>
      </div>
    </article>
  );
}
