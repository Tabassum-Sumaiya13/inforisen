import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkles } from "@/components/ui/Sparkles";
import { Tag } from "@/components/ui/Tag";
import { BenefitAccordion } from "@/components/social-media/BenefitAccordion";
import { FAQ_ACCORDION_ITEMS } from "@/data/faq";

export function Faq ()
{
    return (
        <section
            id="faq"
            aria-labelledby="faq-heading"
            className="relative overflow-hidden bg-page py-16 lg:py-[123px]"
        >
            {/* dark image only; light theme uses plain page color */ }
            <Image
                src="/images/faq/faq-bg.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center [[data-theme=light]_&]:hidden"
            />
            <div aria-hidden className="absolute inset-0 bg-page/40" />

            <Container className="relative">
                <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,685px)] lg:justify-between lg:gap-12">
                    <Reveal className="flex flex-col items-start gap-8">
                        <div className="flex flex-col items-start gap-2">
                            <Sparkles />
                            <Tag>Frequently Asked Question</Tag>
                            <h2
                                id="faq-heading"
                                className="mt-2 font-mono text-xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-2xl lg:text-[28px]"
                            >
                                <span className="block text-primary">Most Asked Questions</span>
                                <span className="block">On Our SMM Panel</span>
                            </h2>
                            <p className="max-w-[280px] text-sm font-medium leading-normal text-body">
                                See our replies to some of the most asked questions about SMM panels.
                            </p>
                        </div>
                        <Button href="#contact" iconAfter={ <ArrowUpRight size={ 16 } /> }>
                            Contact Us
                        </Button>
                    </Reveal>

                    <Reveal>
                        <BenefitAccordion items={ FAQ_ACCORDION_ITEMS } />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}