import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { faqTopics, getFaqTopic } from "@/lib/data/faqs";

export function generateStaticParams() {
  return faqTopics.map((t) => ({ topic: t.slug }));
}

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const t = getFaqTopic(params.topic);
  if (!t) return {};
  return { title: `${t.name} FAQ` };
}

export default function FaqTopicPage({ params }: { params: { topic: string } }) {
  const topic = getFaqTopic(params.topic);
  if (!topic) notFound();

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>FAQ · {topic.ledgerCode}</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {topic.name} FAQ
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible>
          {topic.items.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <CtaBand />
    </>
  );
}
