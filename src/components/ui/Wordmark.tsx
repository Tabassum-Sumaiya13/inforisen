// src/components/ui/Wordmark.tsx
import { cn } from "@/lib/cn";

type WordmarkProps = { className?: string; strokeWidth?: number };

/** Outlined "Inforisen" (1095 x 191 in Figma). Color comes from text-primary. */
export function Wordmark ( { className, strokeWidth = 3 }: WordmarkProps )
{
    return (
        <svg
            viewBox="0 0 1095 191"
            role="img"
            aria-label="Inforisen"
            className={ cn( "overflow-visible font-sans text-primary drop-shadow-[0_0_6px_currentColor]", className ) }
        >
            <text
                x="0"
                y="150"
                textLength="1095"
                lengthAdjust="spacingAndGlyphs"
                fontSize="200"
                fontWeight="600"
                fill="none"
                stroke="currentColor"
                strokeWidth={ strokeWidth }
            >
                Inforisen
            </text>
        </svg>
    );
}