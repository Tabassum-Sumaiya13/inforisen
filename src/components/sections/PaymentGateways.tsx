// src/components/sections/PaymentGateways.tsx
import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  EPS_LOGOS,
  PAY_STATION_LOGOS,
  type PaymentLogo,
} from "@/data/payment-gateways";
import { GatewayGrid } from "./payment-gateways/GatewayGrid";

type PanelProps = {
  label: string;
  logos: PaymentLogo[];
  cols: 7 | 8;
  badge: ReactNode;
};

function GatewayPanel({ label, logos, cols, badge }: PanelProps) {
  return (
    <Reveal>
      <div className="relative rounded-[20px] border-2 border-primary p-5 pt-16 lg:p-10">
        <div className="absolute -top-[43px] left-5 flex items-center rounded-2xl bg-page px-3 lg:left-[70px]">
          {badge}
        </div>
        <GatewayGrid label={label} logos={logos} cols={cols} />
      </div>
    </Reveal>
  );
}

export function PaymentGateways() {
  return (
    <section id="payment-gateways" aria-label="Verified payment gateways">
      <Container className="flex flex-col gap-section">
        <GatewayPanel
          label="Pay Station supported methods"
          logos={PAY_STATION_LOGOS}
          cols={8}
          badge={
            <div className="flex flex-col items-center gap-1 py-2">
              <span className="text-base font-bold text-light">Verified by</span>
              <Image
                src="/images/payment-methods/logos/pay.svg"
                alt="Pay Station"
                width={183}
                height={57}
                unoptimized
              />
            </div>
          }
        />
        <GatewayPanel
          label="EPS supported methods"
          logos={EPS_LOGOS}
          cols={7}
          badge={
            <div className="flex items-center gap-3 py-1">
              <span className="text-2xl font-bold text-eps lg:text-[40px]">
                Pay With
              </span>
              <Image
                src="/images/payment-methods/logos/eps.png"
                alt="EPS"
                width={178}
                height={108}
                className="h-14 w-auto lg:h-[88px]"
              />
            </div>
          }
        />
      </Container>
    </section>
  );
}
