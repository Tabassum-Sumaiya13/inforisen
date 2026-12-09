import Image from "next/image";
import { Star } from "lucide-react";
import type { ReviewPlatform } from "@/data/why-choose";

export function ReviewCard ( { name, logo, width, height, rating }: ReviewPlatform )
{
    return (
        <article className="flex h-[245px] flex-col items-center justify-center gap-6 rounded-[20px] border border-line/80 bg-glass backdrop-blur-sm transition-transform duration-300 motion-safe:hover:-translate-y-1 hover:border-primary">
            <Image
                src={ logo }
                alt={ name }
                width={ width }
                height={ height }
                className="h-auto max-h-[75px] w-auto max-w-[217px]"
            />
            <div role="img" aria-label={ `${ rating } out of 5 stars on ${ name }` } className="flex gap-1">
                { Array.from( { length: 5 } ).map( ( _, i ) => (
                    <Star
                        key={ i }
                        aria-hidden
                        size={ 28 }
                        className={ i < rating ? "fill-primary text-primary" : "text-line" }
                    />
                ) ) }
            </div>
        </article>
    );
}