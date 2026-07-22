import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { calculators } from "@/lib/data/calculators";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "SBA & Commercial Loan Calculators",
  description: "Free calculators for SBA loan payments, DSCR, NOI, cap rate, LTV, business valuation, and more.",
};

export default function CalculatorsPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Calculators</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Commercial Loan Calculators
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Run the numbers before you apply. All calculators are estimates —
            actual terms depend on lender underwriting.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((c) => (
            <StaggerItem key={c.slug}>
              <HoverLift>
                <Link
                  href={`/calculators/${c.slug}`}
                  className="group flex h-full flex-col justify-between rounded-md border border-rule bg-card p-6 transition-colors hover:border-brass"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Calculator className="h-5 w-5 text-brass" />
                      <span className="font-mono-num text-xs text-brass-2">{c.ledgerCode}</span>
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold text-ink group-hover:text-brass-2">
                      {c.name}
                    </p>
                    <p className="mt-2 text-sm text-slate">{c.shortDescription}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm text-brass-2 opacity-0 transition-opacity group-hover:opacity-100">
                    Open Calculator <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <CtaBand />
    </>
  );
}
