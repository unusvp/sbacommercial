import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { industries, industryCategories } from "@/lib/data/industries";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export const metadata: Metadata = {
  title: "Business Acquisition Loans by Industry",
  description: "Explore SBA business acquisition and commercial financing by industry, from restaurants and hotels to manufacturing and franchises.",
};

export default function BusinessLoansPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Business Loans</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Business Acquisition &amp; Commercial Financing by Industry
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Every industry underwrites differently. Browse financing guidance,
            typical deal structures, and required documents for {industries.length}+
            industries we regularly finance.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {industryCategories.map((cat) => (
          <Reveal key={cat} className="mb-12" amount={0.1}>
            <p className="font-mono-num text-xs uppercase tracking-widest text-brass-2">{cat}</p>
            <StaggerGroup className="mt-4 rounded-md border border-rule bg-card" amount={0.05}>
              {industries.filter((i) => i.category === cat).map((ind) => (
                <StaggerItem key={ind.slug}>
                  <Link
                    href={`/business-loans/${ind.slug}`}
                    className="ledger-row group flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-muted/60"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono-num w-20 shrink-0 text-xs text-brass">{ind.ledgerCode}</span>
                      <span className="font-display text-lg text-ink group-hover:text-brass-2">{ind.name}</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="font-mono-num text-sm text-slate">
                        {formatCurrency(ind.typicalLoanRange[0], { compact: true })} – {formatCurrency(ind.typicalLoanRange[1], { compact: true })}
                      </span>
                      <ArrowRight className="h-4 w-4 text-brass opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        ))}
      </section>

      <CtaBand
        title="Don't See Your Industry?"
        description="We finance transactions across virtually every industry. Submit your scenario and a specialist will confirm eligibility."
      />
    </>
  );
}
