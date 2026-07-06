import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/common/Reveal";
import { faqItems } from "@/lib/content";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="Česta pitanja"
      title="Sve što vas zanima"
      containerSize="narrow"
    >
      <Reveal>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
