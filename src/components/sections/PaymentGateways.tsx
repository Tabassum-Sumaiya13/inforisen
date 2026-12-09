// src/components/sections/PaymentGateways.tsx
import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import
    {
        EPS_LOGOS,
        PAY_STATION_LOGOS,
        type PaymentLogo,
    } from "@/data/payment-gateways";

const COLS = { 7: "lg:grid-cols-7", 8: "lg:grid-cols-8" } as const;

type PanelProps = {
    label: string;
    logos: PaymentLogo[];
    cols: keyof typeof COLS;
    badge: ReactNode;
};

function GatewayPanel ( { label, logos, cols, badge }: PanelProps )
{
    return (
        <Reveal>
            <div className="relative rounded-[20px] border-2 border-primary p-5 lg:p-10">
                <div className="absolute -top-[43px] left-5 flex items-center rounded-2xl bg-page px-3 lg:left-[70px]">
                    { badge }
                </div>
                <ul
                    aria-label={ label }
                    className={ cn(
                        "grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-x-3 lg:gap-y-10",
                        COLS[ cols ],
                    ) }
                >
                    { logos.map( ( l ) => (
                        <li
                            key={ l.id }
                            className="group relative h-20 overflow-hidden rounded-xl border border-line bg-page transition duration-300 hover:border-primary motion-safe:hover:-translate-y-1 lg:h-[100px]"
                        >
                            {/* texture: dark theme only */ }
                            <Image
                                src="/images/payment-methods/logos/card-bg.png"
                                alt=""
                                aria-hidden
                                fill
                                sizes="180px"
                                className="object-cover opacity-60 transition-opacity duration-300 group-hover:opacity-100 [[data-theme=light]_&]:hidden"
                            />
                            <Image
                                src={ l.src }
                                alt={ l.name }
                                fill
                                unoptimized={ l.src.endsWith( ".svg" ) }
                                sizes="(min-width:1024px) 180px, 25vw"
                                className="relative object-contain p-5"
                            />
                        </li>
                    ) ) }
                </ul>
            </div>
        </Reveal>
    );
}

export function PaymentGateways ()
{
    return (
        <section id="payment-gateways" aria-label="Verified payment gateways">
            <Container className="flex flex-col gap-section">
                <GatewayPanel
                    label="Pay Station supported methods"
                    logos={ PAY_STATION_LOGOS }
                    cols={ 8 }
                    badge={
                        <div className="flex flex-col items-center gap-1 py-2">
                            <span className="text-base font-bold text-light">Verified by</span>
                            <Image src="/images/payment-methods/logos/pay.svg" alt="Pay Station" width={ 183 } height={ 57 } unoptimized />
                        </div>
                    }
                />
                <GatewayPanel
                    label="EPS supported methods"
                    logos={ EPS_LOGOS }
                    cols={ 7 }
                    badge={
                        <div className="flex items-center gap-3 py-1">
                            <span className="text-2xl font-bold text-eps lg:text-[40px]">Pay With</span>
                            <Image src="/images/payment-methods/logos/eps.png" alt="EPS" width={ 178 } height={ 108 } className="h-14 w-auto lg:h-[88px]" />
                        </div>
                    }
                />
            </Container>
        </section>
    );
}