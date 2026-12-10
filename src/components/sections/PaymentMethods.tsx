import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PaymentOrbit } from "./payment-methods/PaymentOrbit";

export function PaymentMethods ()
{
    return (
        <section id="payment-methods" aria-labelledby="payment-methods-title">
            <Container className="flex flex-col items-center">
                <div className="flex max-w-[885px] flex-col items-center gap-8">
                    <SectionHeading
                        tag="Payment Methods"
                        id="payment-methods-title"
                        description={
                            <>
                                Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
                                Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
                                Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted.
                                <span className="block">
                                    Every transaction is verified through Pay Station and EPS
                                    gateways.
                                </span>
                            </>
                        }
                    >
                        <span className="block text-primary lg:whitespace-nowrap">
                            10+ Payment Methods Available
                        </span>
                        <span className="block lg:whitespace-nowrap">
                            For International User and Local Users
                        </span>
                    </SectionHeading>

                    <Reveal delay={ 0.1 }>
                        <Button
                            href="#signup"
                            magnetic
                            iconAfter={ <ArrowUpRight size={ 16 } aria-hidden className="relative" /> }
                            className="px-7"
                        >
                            Create An Account
                        </Button>
                    </Reveal>
                </div>

                <PaymentOrbit />
            </Container>
        </section>
    );
}