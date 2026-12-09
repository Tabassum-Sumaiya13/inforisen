import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkles } from "@/components/ui/Sparkles";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
    tag: string;
    /** id of the h2, for aria-labelledby on the section */
    id?: string;
    /** the h2 content (use one <span className="block"> per line) */
    children: ReactNode;
    description?: ReactNode;
    titleClassName?: string;
    className?: string;
};

/** Sparkles + tag + h2 (+ paragraph). Same pattern in most sections. */
export function SectionHeading ( {
    tag,
    id,
    children,
    description,
    titleClassName,
    className,
}: SectionHeadingProps )
{
    return (
        <Reveal className={ cn( "flex flex-col items-center gap-2 text-center", className ) }>
            <div className="flex flex-col items-center gap-2">
                <Sparkles />
                <Tag>{ tag }</Tag>
            </div>
            <div className="flex flex-col items-center gap-4">
                <h2
                    id={ id }
                    className={ cn(
                        "font-mono text-xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-2xl lg:text-[28px]",
                        titleClassName,
                    ) }
                >
                    { children }
                </h2>
                { description && (
                    <p className="max-w-[673px] text-sm font-medium leading-normal text-body">
                        { description }
                    </p>
                ) }
            </div>
        </Reveal>
    );
}