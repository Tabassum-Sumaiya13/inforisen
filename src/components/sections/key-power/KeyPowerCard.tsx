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
                "group flex h-full flex-col gap-8 rounded-[20px] border border-line p-6 transition duration-300 hover:-translate-y-1 hover:border-primary motion-reduce:hover:translate-y-0 sm:p-8",
                inverted
                    ? "bg-linear-to-t from-surface via-surface to-primary-deep/25"
                    : "bg-linear-to-b from-surface via-surface to-primary-deep/25",
            ) }
        >
            <div className="flex size-20 shrink-0 items-center justify-center rounded-xl border border-line bg-glass transition duration-300 group-hover:border-primary motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-6">
                <Image
                    src={ item.icon } alt="" width={ 48 } height={ 48 }
                    className="size-12 object-contain transition-transform duration-300 motion-safe:group-hover:scale-110"
                />
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="text-base font-semibold leading-normal text-primary">{ item.title }</h3>
                <p className="text-sm font-medium leading-normal text-body">{ item.text }</p>
            </div>
        </article>
    );
}