import { cn } from "@/lib/cn";

const SIZES = [ 10, 20, 30, 20, 10 ] as const;

/** Row of 5 twinkling stars (10, 20, 30, 20, 10px, gap 2px). */
export function Sparkles ( { className }: { className?: string } )
{
    return (
        <span aria-hidden className={ cn( "flex items-center gap-0.5", className ) }>
            { SIZES.map( ( size, i ) => (
                <svg
                    key={ i }
                    viewBox="0 0 24 24"
                    width={ size }
                    height={ size }
                    className="fill-body motion-safe:animate-pulse"
                    style={ { animationDelay: `${ i * 0.25 }s` } }
                >
                    <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
                </svg>
            ) ) }
        </span>
    );
}