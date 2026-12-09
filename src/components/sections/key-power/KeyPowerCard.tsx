import Image from "next/image";
import { cn } from "@/lib/cn";
import type { KeyPowerItem } from "@/data/key-power";

type KeyPowerCardProps = {
    item: KeyPowerItem;
    /** middle column: gradient is flipped (brown top → dark bottom) */
    inverted?: boolean;
};

export function KeyPowerCard ( { item, inverted = false }: KeyPowerCardProps )
{
    return (
        <article
            className={ cn(
                "flex h-full flex-col gap-8 rounded-[20px] border border-line p-6 sm:p-8",
                "transition-[transform,border-color] duration-300",
                "motion-safe:hover:-translate-y-1 hover:border-primary",
                inverted
                    ? "bg-linear-to-t from-page from-40% to-primary/25"
                    : "bg-linear-to-b from-page from-40% to-primary/25",
            ) }
        >
            <div className="flex size-20 shrink-0 items-center justify-center rounded-xl border border-line bg-glass">
                <Image src={ item.icon } alt="" width={ 48 } height={ 48 } className="size-12 object-contain" />
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold leading-normal text-primary">{ item.title }</h3>
                <p className="text-sm font-medium leading-normal text-body">{ item.text }</p>
            </div>
        </article>
    );
}