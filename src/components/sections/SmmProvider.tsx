import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LockIcon } from "@/components/ui/LockIcon";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkles } from "@/components/ui/Sparkles";
import { Tag } from "@/components/ui/Tag";
import { providerContent as c } from "@/data/provider";
import { ProviderVisual } from "./provider/ProviderVisual";

export function SmmProvider ()
{
    return (
        <section
            id="smm-provider"
            aria-labelledby="smm-provider-title"
            className="relative overflow-hidden bg-page py-12 lg:py-[62px]"
        >
            <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,639px)] lg:justify-between lg:gap-12">
                <div className="flex flex-col items-start gap-8">
                    <Reveal className="flex flex-col items-start gap-2">
                        <div className="flex flex-col items-start gap-2">
                            <Sparkles />
                            <Tag>{ c.tag }</Tag>
                        </div>
                        <h2
                            id="smm-provider-title"
                            className="mt-0 font-mono text-xl font-medium leading-[1.4] tracking-[-0.04em] text-light sm:text-2xl lg:text-[28px]"
                        >
                            { c.titleLead } <span className="text-primary">{ c.titleHighlight }</span>
                        </h2>
                        <div className="flex flex-col gap-2 pt-2 text-sm font-medium leading-normal text-body">
                            { c.paragraphs.map( ( p ) => (
                                <p key={ p }>{ p }</p>
                            ) ) }
                        </div>
                    </Reveal>

                    <Reveal delay={ 0.1 }>
                        <Button href={ c.cta.href } icon={ <LockIcon /> } className="px-7">
                            { c.cta.label }
                        </Button>
                    </Reveal>
                </div>

                <ProviderVisual { ...c.visual } />
            </Container>
        </section>
    );
}