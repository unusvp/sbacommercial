import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { resources, resourceCategories } from "@/lib/data/resources";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "SBA Resource Library",
  description: "Guides on SBA terminology, closing costs, environmental reports, appraisals, personal guarantees, and equity injection requirements.",
};

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>SBA Resource Library</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Guides &amp; Reference Articles
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Borrower-friendly explanations of the terms, documents, and processes
            you&apos;ll encounter throughout your SBA loan.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {resourceCategories.map((cat) => (
          <Reveal key={cat} className="mb-12" amount={0.1}>
            <p className="font-mono-num text-xs uppercase tracking-widest text-brass-2">{cat}</p>
            <StaggerGroup className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {resources.filter((r) => r.category === cat).map((r) => (
                <StaggerItem key={r.slug}>
                  <HoverLift>
                    <Link
                      href={`/resources/${r.slug}`}
                      className="group flex h-full flex-col justify-between rounded-md border border-rule bg-card p-6 transition-colors hover:border-brass"
                    >
                      <div>
                        <span className="font-mono-num text-xs text-brass-2">{r.ledgerCode}</span>
                        <p className="mt-2 font-display text-lg font-semibold leading-snug text-ink group-hover:text-brass-2">
                          {r.title}
                        </p>
                        <p className="mt-2 text-sm text-slate">{r.excerpt}</p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-rule pt-4 text-xs text-slate">
                        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {r.readTime} read</span>
                        <ArrowRight className="h-4 w-4 text-brass opacity-0 transition-opacity group-hover:opacity-100" />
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
