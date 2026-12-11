import { SectionHeading } from "@/components/ui/SectionHeading";
import { clientFeedback as c } from "@/data/client-feedback";
import { FeedbackSlider } from "./client-feedback/FeedbackSlider";

export function ClientFeedback() {
  return (
    <section
      id="client-feedback"
      aria-labelledby="client-feedback-title"
      className="relative overflow-x-clip bg-page"
    >
      <FeedbackSlider
        items={c.testimonials}
        label={c.tag}
        heading={
          <SectionHeading
            tag={c.tag}
            id="client-feedback-title"
            description={c.description}
            className="mx-auto max-w-[885px] px-5"
          >
            <span className="block">{c.titleLead}</span>
            <span className="block text-primary">{c.titleHighlight}</span>
          </SectionHeading>
        }
      />
    </section>
  );
}
