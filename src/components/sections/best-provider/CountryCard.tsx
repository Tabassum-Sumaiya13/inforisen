import { cn } from "@/lib/cn";
import type { CountryProvider } from "@/data/countries";

type CountryCardProps = { item: CountryProvider; side: "left" | "right" };

export function CountryCard ( { item, side }: CountryCardProps )
{
    return (
        <article className="group relative">
            {/* gold bracket facing the center line (xl only) */ }
            <div
                aria-hidden
                className={ cn(
                    "pointer-events-none absolute -inset-y-6 hidden w-[180px] border-primary/60 transition-colors duration-300 group-hover:border-primary xl:block",
                    side === "left"
                        ? "-right-6 rounded-r-3xl border-y-2 border-r-2 [mask-image:linear-gradient(to_right,transparent,black_45%)]"
                        : "-left-6 rounded-l-3xl border-y-2 border-l-2 [mask-image:linear-gradient(to_left,transparent,black_45%)]",
                ) }
            />
            <div className="relative flex min-h-[202px] flex-col gap-2 rounded-lg border border-line/60 bg-linear-to-br from-glass to-transparent p-6 sm:p-10">
                <h3 className="text-xl font-semibold leading-normal text-primary">{ item.title }</h3>
                <p className="text-sm leading-normal text-light">{ item.text }</p>
            </div>
        </article>
    );
}