import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { industries, industryCategories } from "@/lib/data/industries";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "Success Stories",
  description: "Real transaction case studies across restaurants, hotels, medical practices, franchises, manufacturing, and more.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Success Stories</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Borrowers Who Closed With Confidence
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Case studies organized by industry. Figures and names are illustrative.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {industryCategories.map((cat) => (
          <Reveal key={cat} className="mb-14" amount={0.1}>
            <p className="font-mono-num text-xs uppercase tracking-widest text-brass-2">{cat}</p>
            <StaggerGroup className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industries.filter((i) => i.category === cat).map((ind) => (
                <StaggerItem key={ind.slug}>
                  <HoverLift>
                    <Link
                      href={`/success-stories/${ind.slug}`}
                      className="group flex h-full flex-col justify-between rounded-md border border-rule bg-card p-6 transition-colors hover:border-brass"
                    >
                      <div>
                        <Quote className="h-5 w-5 text-brass" />
                        <p className="mt-3 font-display text-base leading-snug text-ink">
                          &ldquo;{ind.successStory.quote}&rdquo;
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-rule pt-4 text-xs">
                        <div>
                          <p className="font-semibold text-ink">{ind.successStory.name}</p>
                          <p className="text-slate">{ind.successStory.location}</p>
                        </div>
                        <span className="font-mono-num text-brass-2">
                          {formatCurrency(ind.successStory.amount, { compact: true })}
                        </span>
                      </div>
                    </Link>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
