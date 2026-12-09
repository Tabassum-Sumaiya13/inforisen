import Image from "next/image";
import { Star } from "lucide-react";
import type { Testimonial } from "@/data/client-feedback";

export function TestimonialCard ( { quote, name, role, avatar, rating }: Testimonial )
{
    return (
        <article className="flex w-[85vw] max-w-[510px] shrink-0 snap-center flex-col gap-3 sm:w-[510px]">
            <div>
                <div className="flex flex-col gap-6 rounded-[20px] border border-line/60 bg-linear-to-b from-glass to-transparent px-6 py-8 sm:px-10 sm:py-12">
                    <div
                        role="img"
                        aria-label={ `${ rating } out of 5 stars` }
                        className="flex w-fit gap-1 rounded-lg bg-surface px-2.5 py-2"
                    >
                        { Array.from( { length: 5 } ).map( ( _, i ) => (
                            <Star
                                key={ i }
                                aria-hidden
                                size={ 16 }
                                className={ i < rating ? "fill-light text-light" : "text-line" }
                            />
                        ) ) }
                    </div>
                    <p className="text-sm leading-normal text-light">{ quote }</p>
                </div>
                <span
                    aria-hidden
                    className="ml-5 block h-[23px] w-[38px] bg-line/70 [clip-path:polygon(0_0,100%_0,50%_100%)]"
                />
            </div>

            <div className="flex items-center gap-3.5 pl-2">
                <Image
                    src={ avatar }
                    alt=""
                    width={ 70 }
                    height={ 70 }
                    className="size-[70px] rounded-full border-2 border-primary object-cover"
                />
                <div className="flex flex-col gap-2">
                    <p className="text-base font-semibold text-primary">{ name }</p>
                    <p className="text-sm text-body">{ role }</p>
                </div>
            </div>
        </article>
    );
}