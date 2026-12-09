import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/LockIcon";
import { Reveal } from "@/components/ui/Reveal";
import type { Step } from "@/data/how-to-use";

// Figma layer "Abstract Design" (942 x 706)
const PATTERN = encodeURI( "/images/how-to-use/Abstract Design.svg" );

type StepCardProps = {
    step: Step;
    index: number;
};

export function StepCard ( { step, index }: StepCardProps )
{
    const { cta } = step;

    return (
        <li>
            <Reveal delay={ ( index % 2 ) * 0.12 } className="relative h-full pl-4">
                <article className="group relative flex h-full flex-col items-start gap-6 overflow-clip rounded-[20px] border border-line bg-surface px-6 py-8 transition duration-300 hover:-translate-y-1 hover:border-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-10">
                    <Image
                        src={ PATTERN }
                        alt=""
                        aria-hidden
                        width={ 942 }
                        height={ 706 }
                        unoptimized
                        className="pointer-events-none absolute -top-px left-[calc(50%+156px)] max-w-none -translate-x-1/2 select-none"
                    />

                    <div
                        className="relative flex flex-col gap-3"
                        style={ { maxWidth: step.textMaxWidth } }
                    >
                        <h3 className="text-2xl font-semibold leading-normal text-light">
                            <span className="sr-only">Step { index + 1 }: </span>
                            { step.title }
                        </h3>
                        <p className="text-sm font-medium leading-normal text-body">
                            { step.description }
                        </p>
                    </div>

                    <Button
                        href={ cta.href }
                        variant={ cta.variant }
                        icon={ cta.variant === "primary" ? <LockIcon /> : undefined }
                        className="px-7"
                    >
                        { cta.label }
                    </Button>
                </article>

                {/* roman number badge, half outside the card (Figma: 32 x 32, top 40) */ }
                <span
                    aria-hidden
                    className="absolute left-0 top-10 z-10 flex size-8 items-center justify-center rounded bg-gradient-to-b from-primary to-primary-deep/70 font-serif text-sm font-bold text-white backdrop-blur-[2px]"
                >
                    { step.numeral }
                </span>
            </Reveal>
        </li>
    );
}