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
  title: "SBA 504 Loans | Requirements, Structure & Rates",
  description: "Designed for owner-occupied commercial real estate and major equipment purchases, with long-term fixed-rate financing.",
};

const idealFor = ["Office buildings", "Medical facilities", "Industrial properties", "Manufacturing", "Warehouses", "Large equipment purchases"];

const structure = [
  { label: "Bank first-lien loan", pct: "~50%" },
  { label: "CDC / SBA debenture (second lien)", pct: "~30–40%" },
  { label: "Borrower equity injection", pct: "~10–20%" },
];

const faq = getFaqTopic("sba-504");

export default function Sba504Page() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>SBA Loan Programs · 504</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            SBA 504 Loans
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Long-term, fixed-rate financing for owner-occupied commercial real
            estate and major fixed-asset equipment purchases.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <StaggerGroup className="space-y-12" amount={0.05}>
          <StaggerItem>
            <Eyebrow>Owner-Occupied Property Requirements</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Ideal For</h2>
            <StaggerGroup className="mt-5 grid gap-3 sm:grid-cols-2">
              {idealFor.map((u) => (
                <StaggerItem key={u}>
                  <div className="flex items-center gap-2.5 rounded-md border border-rule bg-card p-4 text-sm text-charcoal">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brass" /> {u}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <p className="mt-4 text-sm text-slate">
              Businesses must generally occupy at least 51% of the property for
              existing buildings (60% for new construction) to qualify for 504
              financing.
            </p>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>SBA 504 Structure</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">How SBA 504 Loans Are Structured</h2>
            <div className="mt-5 rounded-md border border-rule bg-card">
              {structure.map((s) => (
                <div key={s.label} className="ledger-row flex items-center justify-between px-5 py-4">
                  <span className="text-sm text-charcoal">{s.label}</span>
                  <span className="font-mono-num text-sm text-brass-2">{s.pct}</span>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>SBA 504 vs Conventional Loans</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Why Choose 504 Over Conventional</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-charcoal">
              <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> Lower down payment than most conventional commercial loans (typically 10-20%)</li>
              <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> Long-term fixed rate on the CDC debenture portion (10, 20, or 25-year terms)</li>
              <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> Preserves working capital that a larger conventional down payment would tie up</li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>Equipment Financing</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Major Equipment Purchases</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Beyond real estate, SBA 504 loans can finance major long-life
              equipment — from manufacturing lines to car wash tunnels — with the
              same fixed-rate CDC debenture structure. Try the{" "}
              <a href="/calculators/equipment-loan-calculator" className="text-brass-2 underline underline-offset-2">
                Equipment Loan Calculator
              </a>{" "}
              to estimate payments.
            </p>
          </StaggerItem>

          {faq && (
            <StaggerItem>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">SBA 504 FAQs</h2>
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
          <LoanScenarioForm title="Check Your SBA 504 Eligibility" />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
