import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clientFeedback as c } from "@/data/client-feedback";
import { FeedbackSlider } from "./client-feedback/FeedbackSlider";

export function ClientFeedback ()
{
    return (
        <section
            id="client-feedback"
            aria-labelledby="client-feedback-title"
            className="relative flex flex-col gap-10 overflow-hidden bg-page py-10 lg:gap-[60px] lg:py-2.5"
        >
            <SectionHeading
                tag={ c.tag }
                id="client-feedback-title"
                description={ c.description }
                className="mx-auto max-w-[885px] px-5"
            >
                <span className="block">{ c.titleLead }</span>
                <span className="block text-primary">{ c.titleHighlight }</span>
            </SectionHeading>

            <Reveal delay={ 0.1 }>
                <FeedbackSlider items={ c.testimonials } label={ c.tag } />
            </Reveal>
        </section>
    );
}