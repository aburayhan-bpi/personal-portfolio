"use client";

import { faqs } from "@/components/portfolio/data";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const leftFaqs = faqs.filter((_, index) => index % 2 === 0);
const rightFaqs = faqs.filter((_, index) => index % 2 === 1);

function FaqAccordion({
  items,
  defaultValue,
}: {
  items: typeof faqs;
  defaultValue: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultValue}
      className="space-y-[21px]"
    >
      {items.map((faq) => (
        <AccordionItem
          key={faq.question}
          value={`item-${faq.question}`}
          className="overflow-hidden rounded-[16px] border border-[rgba(238,68,1,0.4)] border-b-0 px-2 py-2"
        >
          <AccordionTrigger className="items-center px-0 py-0 text-left text-[17px] font-semibold leading-[1.35] text-white hover:no-underline lg:text-[18px] [&>svg]:mt-0 [&>svg]:size-4 [&>svg]:text-[#ff8a52]">
            <span className="pr-4">{faq.question}</span>
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="mb-2 border-t border-[rgba(238,68,1,0.35)]" />
            <p className="max-w-[567px] text-sm leading-6 text-white/82">
              {faq.answer}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-28 pt-18 lg:scroll-mt-32 lg:pt-[12.5rem]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[100px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:justify-between lg:gap-6 min-[1440px]:grid-cols-[608px_608px]">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
            <p className="mt-4 max-w-[38rem] text-base leading-8 text-white/72">
              If you have any other questions or feedback, please{" "}
              <Link
                href="#contact"
                className="text-[#ef4502] underline decoration-[#ef4502]/75 underline-offset-4 transition hover:text-[#ff8a52] hover:decoration-[#ff8a52]"
              >
                contact me
              </Link>{" "}
              and I&apos;ll get back to you shortly.
            </p>
          </Reveal>

          <div />
        </div>

        <div className="mt-12 lg:hidden">
          <FaqAccordion
            items={faqs}
            defaultValue={`item-${faqs[0]?.question ?? ""}`}
          />
        </div>

        <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-2 min-[1440px]:grid-cols-[608px_608px] min-[1440px]:justify-between">
          <Reveal>
            <FaqAccordion
              items={leftFaqs}
              defaultValue={`item-${leftFaqs[0]?.question ?? ""}`}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion
              items={rightFaqs}
              defaultValue={`item-${rightFaqs[0]?.question ?? ""}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
