"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import type { BenefitItem } from "@/data/social-media";

type BenefitAccordionProps = {
    items: readonly BenefitItem[];
    defaultOpenId?: string;
    
};

export function BenefitAccordion ( { items, defaultOpenId }: BenefitAccordionProps )
{
    const [ openId, setOpenId ] = useState<string | null>( defaultOpenId ?? items[ 0 ]?.id ?? null );

    return (
        <div className="flex w-full flex-col">
            { items.map( ( item ) =>
            {
                const open = item.id === openId;
                const panelId = `benefit-panel-${ item.id }`;
                const btnId = `benefit-btn-${ item.id }`;
                
                return (
                    <div
                        key={ item.id }
                        className={ cn(
                            "px-5 transition-colors duration-300 sm:px-8",
                            open
                                ? "rounded-2xl bg-linear-to-br from-primary to-primary-deep text-white"
                                : "border-b border-line text-light",
                        ) }
                    >
                        <h3>
                            <button
                                id={ btnId }
                                type="button"
                                aria-expanded={ open }
                                aria-controls={ panelId }
                                onClick={ () => setOpenId( open ? null : item.id ) }
                                className="flex w-full items-center justify-between gap-5 py-6 text-left text-lg font-semibold leading-normal sm:text-xl"
                            >
                                { item.title }
                                <span
                                    aria-hidden
                                    className={ cn(
                                        "flex size-7 shrink-0 items-center justify-center rounded-lg",
                                        open ? "bg-white text-primary" : "bg-primary text-white",
                                    ) }
                                >
                                    { open ? <Minus size={ 16 } /> : <Plus size={ 16 } /> }
                                </span>
                            </button>
                        </h3>
                        <div
                            id={ panelId }
                            role="region"
                            aria-labelledby={ btnId }
                            inert={ !open }
                            className={ cn(
                                "grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300",
                                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                            ) }
                        >
                            <div className="overflow-hidden">
                                <p className="pb-6 text-sm font-medium leading-normal">{ item.text }</p>
                            </div>
                        </div>
                    </div>
                );
            } ) }
        </div>
    );
}