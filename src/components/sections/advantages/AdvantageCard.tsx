import Image from "next/image";
import type { AdvantageItem } from "@/data/advantages";

export function AdvantageCard ( { item }: { item: AdvantageItem } )
{
    const { icon, title, description } = item;
    return (
        <article className="group relative h-full overflow-hidden rounded-[20px] border-4 border-line bg-surface p-6 shadow-[0_4px_4px] shadow-black/25 transition duration-300 hover:-translate-y-1 hover:border-primary motion-reduce:transition-none sm:p-8 lg:min-h-[361px]">
            {/* decorative art (position/opacity estimated) */ }
            <Image
                src="/images/advantages/abstract-design.svg"
                alt=""
                width={ 342 }
                height={ 253 }
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 opacity-40"
            />

            <div className="relative flex flex-col gap-8">
                <div className="flex size-20 items-center justify-center rounded-2xl border-4 border-line bg-surface">
                    <Image
                        src={ icon.src }
                        alt=""
                        width={ icon.width }
                        height={ icon.height }
                        className="object-contain transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold leading-normal text-primary">{ title }</h3>
                    <p className="text-sm font-medium leading-normal text-body">{ description }</p>
                </div>
            </div>
        </article>
    );
}