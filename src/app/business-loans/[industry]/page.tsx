import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Quote } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { LoanScenarioForm } from "@/components/site/loan-scenario-form";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { industries, getIndustry } from "@/lib/data/industries";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

type PageParams = { industry: string };

export function generateStaticParams() {
  return industries.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: `${industry.name} SBA Loans`,
    description: industry.summary,
  };
}

export default async function IndustryPage({ params }: { params: Promise<PageParams> }) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related = industries.filter((i) => i.category === industry.category && i.slug !== industry.slug).slice(0, 4);

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-mono-num">{industry.ledgerCode}</Badge>
            <span className="text-xs uppercase tracking-widest text-slate">{industry.category}</span>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            {industry.name} SBA Loans
          </h1>
          <p className="mt-4 max-w-2xl text-slate">{industry.summary}</p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <Stat label="Typical Loan Range" value={`${formatCurrency(industry.typicalLoanRange[0], { compact: true })} – ${formatCurrency(industry.typicalLoanRange[1], { compact: true })}`} />
            <Stat label="Typical Down Payment" value={industry.typicalDownPayment} />
            <Stat label="Avg. Time to Close" value={industry.avgTimeToClose} />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <StaggerGroup className="space-y-12" amount={0.05}>
          <StaggerItem>
            <Eyebrow>Financing Structure</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              How a Typical {industry.name.replace(/s$/, "")} Deal Is Structured
            </h2>
            <div className="mt-5 rounded-md border border-rule bg-card">
              {industry.financingStructure.map((f) => (
                <div key={f.label} className="ledger-row flex items-center justify-between px-5 py-4">
                  <span className="text-sm text-charcoal">{f.label}</span>
                  <span className="font-mono-num text-sm text-brass-2">{f.pct}</span>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>Industry Challenges</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              What Lenders Look At Closely
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {industry.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-md border border-rule bg-card p-4 text-sm text-charcoal">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> {c}
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <Eyebrow>Documents Needed</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              Prepare These Before You Apply
            </h2>
            <ul className="mt-5 space-y-2.5">
              {industry.documents.map((d) => (
                <li key={d} className="flex items-center gap-2.5 text-sm text-charcoal">
                  <FileText className="h-4 w-4 shrink-0 text-brass-2" /> {d}
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <Card className="border-ledger/30 bg-ledger/5">
              <CardContent className="pt-6">
                <Quote className="h-6 w-6 text-ledger" />
                <p className="mt-3 font-display text-xl leading-snug text-ink">
                  &ldquo;{industry.successStory.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-semibold text-ink">{industry.successStory.name}</p>
                    <p className="text-slate">{industry.successStory.location}</p>
                  </div>
                  <p className="font-mono-num text-ledger">
                    {formatCurrency(industry.successStory.amount, { compact: true })} financed
                  </p>
                </div>
              </CardContent>
            </Card>
          </StaggerItem>

          {related.length > 0 && (
            <StaggerItem>
              <Eyebrow>Related Industries</Eyebrow>
              <div className="mt-4 flex flex-wrap gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/business-loans/${r.slug}`}
                    className="flex items-center gap-1.5 rounded-sm border border-rule bg-card px-4 py-2 text-sm text-ink hover:border-brass hover:text-brass-2"
                  >
                    {r.name} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </StaggerItem>
          )}
        </StaggerGroup>

        <Reveal direction="right" className="lg:sticky lg:top-28 lg:h-fit">
          <LoanScenarioForm
            title={`Get Pre-Qualified for a ${industry.name.replace(/s$/, "")} Loan`}
            description="Tell us about your transaction and a specialist will follow up within one business day."
            defaultIndustry={industry.name}
          />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono-num text-lg font-semibold text-ink">{value}</p>
      <p className="text-xs uppercase tracking-wide text-slate">{label}</p>
    </div>
  );
}
