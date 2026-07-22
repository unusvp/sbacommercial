import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { faqTopics } from "@/lib/data/faqs";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about SBA 7(a), SBA 504, restaurant loans, hotel loans, franchise financing, and startup loans.",
};

export default function FaqIndexPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Frequently Asked Questions</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            SBA Loan FAQ
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Browse by topic, or submit your own question and a specialist will
            follow up directly.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <StaggerGroup className="grid gap-4 sm:grid-cols-2">
          {faqTopics.map((t) => (
            <StaggerItem key={t.slug}>
              <HoverLift>
                <Link
                  href={`/faq/${t.slug}`}
                  className="group flex items-center justify-between rounded-md border border-rule bg-card p-6 transition-colors hover:border-brass"
                >
                  <div>
                    <span className="font-mono-num text-xs text-brass-2">{t.ledgerCode}</span>
                    <p className="mt-1 font-display text-lg font-semibold text-ink group-hover:text-brass-2">{t.name}</p>
                    <p className="mt-1 text-xs text-slate">{t.items.length} questions</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-brass opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <CtaBand title="Still Have Questions?" description="Reach out directly and a loan specialist will get back to you within one business day." secondaryLabel="Contact Us" secondaryHref="/contact" />
    </>
  );
}
