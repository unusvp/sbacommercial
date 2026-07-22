import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { faqTopics, getFaqTopic } from "@/lib/data/faqs";
import { Reveal } from "@/components/motion/reveal";

type PageParams = { topic: string };

export function generateStaticParams() {
  return faqTopics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { topic: slug } = await params;
  const t = getFaqTopic(slug);
  if (!t) return {};
  return { title: `${t.name} FAQ` };
}

export default async function FaqTopicPage({ params }: { params: Promise<PageParams> }) {
  const { topic: slug } = await params;
  const topic = getFaqTopic(slug);
  if (!topic) notFound();

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>FAQ · {topic.ledgerCode}</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {topic.name} FAQ
          </h1>
        </Reveal>
      </section>

      <Reveal as="section" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible>
          {topic.items.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>

      <CtaBand />
    </>
  );
}
