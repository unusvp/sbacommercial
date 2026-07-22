import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { LoanScenarioForm } from "@/components/site/loan-scenario-form";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { getFaqTopic } from "@/lib/data/faqs";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export const metadata: Metadata = {
  title: "SBA 7(a) Loans | Requirements, Process & Rates",
  description: "The SBA's most flexible financing program for business acquisitions, commercial real estate, working capital, equipment, partner buyouts, and expansion.",
};

const uses = ["Business acquisitions", "Commercial real estate", "Working capital", "Equipment purchases", "Partner buyouts", "Business expansion", "Debt refinancing", "Franchise financing"];

const requirements = [
  "For-profit business operating in the U.S. or its territories",
  "Meets SBA small business size standards",
  "Reasonable owner equity injection",
  "Ability to demonstrate repayment from business cash flow",
  "Personal guarantee from owners with 20%+ ownership",
];

const timeline = [
  { step: "Application & Documentation", desc: "Submit financials, tax returns, and transaction details." },
  { step: "Lender Underwriting", desc: "Lender reviews cash flow, collateral, and credit." },
  { step: "SBA Processing", desc: "Loan is processed under the lender's SBA delegated authority or submitted to SBA." },
  { step: "Closing", desc: "Final documents, third-party reports, and funding." },
];

const faq = getFaqTopic("sba-7a");

export default function Sba7aPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>SBA Loan Programs · 7(a)</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            SBA 7(a) Loans
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            The SBA&apos;s most flexible financing program — a single loan structure
            that can fund almost any legitimate business purpose, up to $5 million.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <StaggerGroup className="space-y-12" amount={0.05}>
          <StaggerItem>
            <Eyebrow>What It's Used For</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">SBA 7(a) Loan Uses</h2>
            <StaggerGroup className="mt-5 grid gap-3 sm:grid-cols-2">
              {uses.map((u) => (
                <StaggerItem key={u}>
                  <div className="flex items-center gap-2.5 rounded-md border border-rule bg-card p-4 text-sm text-charcoal">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brass" /> {u}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>Eligibility</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">SBA 7(a) Loan Requirements</h2>
            <div className="mt-5 rounded-md border border-rule bg-card">
              {requirements.map((r, i) => (
                <div key={r} className="ledger-row flex items-start gap-4 px-5 py-4">
                  <span className="font-mono-num mt-0.5 text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm text-charcoal">{r}</span>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>Loan Process</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">SBA 7(a) Loan Process</h2>
            <div className="mt-5 space-y-4">
              {timeline.map((t, i) => (
                <div key={t.step} className="flex gap-4 rounded-md border border-rule bg-card p-5">
                  <span className="font-mono-num text-xl text-brass">{i + 1}</span>
                  <div>
                    <p className="font-display font-semibold text-ink">{t.step}</p>
                    <p className="mt-1 text-sm text-slate">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>Rates</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">SBA 7(a) Interest Rates</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              SBA 7(a) rates are typically variable, tied to the Prime Rate plus a
              lender spread within SBA-permitted maximums. Some lenders also offer
              fixed-rate options depending on loan size and use of proceeds. Use our{" "}
              <a href="/calculators/sba-loan-calculator" className="text-brass-2 underline underline-offset-2">
                SBA Loan Calculator
              </a>{" "}
              to estimate payments under different rate scenarios.
            </p>
          </StaggerItem>

          {faq && (
            <StaggerItem>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">SBA 7(a) FAQs</h2>
              <Accordion type="single" collapsible className="mt-4">
                {faq.items.map((item) => (
                  <AccordionItem key={item.q} value={item.q}>
                    <AccordionTrigger>{item.q}</AccordionTrigger>
                    <AccordionContent>{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </StaggerItem>
          )}
        </StaggerGroup>

        <Reveal direction="right" className="lg:sticky lg:top-28 lg:h-fit">
          <LoanScenarioForm title="Check Your SBA 7(a) Eligibility" />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
