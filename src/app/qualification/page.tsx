import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "SBA Qualification Center",
  description: "Understand SBA loan requirements for credit score, down payment, collateral, DSCR, liquidity, net worth, and business experience.",
};

const sections = [
  { title: "SBA Loan Requirements", body: "Borrowers must operate a for-profit business in the U.S. or its territories, meet SBA size standards, and demonstrate the ability to repay the loan from business cash flow." },
  { title: "SBA Credit Score Requirements", body: "Most lenders look for a personal credit score in the high 600s or above. Strong cash flow and collateral can sometimes offset a lower score on a case-by-case basis." },
  { title: "SBA Down Payment Requirements", body: "Down payments typically range from 0% for certain healthcare and real estate-heavy transactions up to 25% for higher-risk industries like hospitality and startups." },
  { title: "SBA Collateral Requirements", body: "SBA lenders generally take all available business collateral, and may require a lien on personal real estate if business collateral doesn't fully cover the loan — though a loan won't be declined solely for insufficient collateral." },
  { title: "SBA DSCR Requirements", body: "Debt Service Coverage Ratio (DSCR) measures cash flow available to cover debt payments. Most lenders look for a minimum DSCR of 1.15x to 1.25x, though this varies by lender and industry." },
  { title: "SBA Liquidity Requirements", body: "Lenders typically want to see borrowers retain some post-closing liquidity as a cushion, rather than depleting all personal cash into the down payment." },
  { title: "SBA Net Worth Requirements", body: "SBA size standards also consider borrower net worth and average net income, which factor into overall eligibility alongside industry-specific revenue and employee count standards." },
  { title: "SBA Business Experience Requirements", body: "Relevant industry or management experience strengthens an application, particularly for acquisitions and startups. Lenders often want to see a resume demonstrating direct or transferable experience." },
];

export default function QualificationPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>SBA Qualification Center</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Do You Qualify for an SBA Loan?
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            SBA eligibility looks at several factors together — no single number
            disqualifies you on its own. Here&apos;s what lenders evaluate.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <StaggerGroup className="grid gap-6 sm:grid-cols-2">
          {sections.map((s, i) => (
            <StaggerItem key={s.title}>
              <HoverLift>
                <Card className="h-full">
                  <CardHeader>
                    <span className="font-mono-num text-xs text-brass-2">QUAL-{String(i + 1).padStart(2, "0")}</span>
                    <CardTitle className="mt-1">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-sm text-slate">{s.body}</CardContent>
                </Card>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <CtaBand title="Not Sure Where You Stand?" description="Submit your scenario and a specialist will give you an honest read on eligibility." />
    </>
  );
}
