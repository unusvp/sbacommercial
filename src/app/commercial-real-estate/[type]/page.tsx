import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { LoanScenarioForm } from "@/components/site/loan-scenario-form";
import { Badge } from "@/components/ui/badge";
import { propertyTypes, getPropertyType } from "@/lib/data/properties";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

type PageParams = { type: string };

export function generateStaticParams() {
  return propertyTypes.map((p) => ({ type: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { type: slug } = await params;
  const p = getPropertyType(slug);
  if (!p) return {};
  return { title: `${p.name} Financing`, description: p.summary };
}

export default async function PropertyTypePage({ params }: { params: Promise<PageParams> }) {
  const { type: slug } = await params;
  const property = getPropertyType(slug);
  if (!property) notFound();

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-mono-num">{property.ledgerCode}</Badge>
            <Badge variant="brass">{property.bestProgram}</Badge>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            {property.name} Financing
          </h1>
          <p className="mt-4 max-w-2xl text-slate">{property.summary}</p>
          <p className="mt-6 font-mono-num text-sm text-ink">
            Typical Loan Range: {formatCurrency(property.typicalLoanRange[0], { compact: true })} – {formatCurrency(property.typicalLoanRange[1], { compact: true })}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <StaggerGroup className="space-y-10">
          <StaggerItem>
            <Eyebrow>Key Considerations</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              What to Plan For
            </h2>
            <ul className="mt-5 space-y-3">
              {property.considerations.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-md border border-rule bg-card p-4 text-sm text-charcoal">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> {c}
                </li>
              ))}
            </ul>
          </StaggerItem>
          <StaggerItem>
            <div className="rounded-md border border-rule bg-parchment-2 p-6 text-sm text-slate">
              Recommended program: <span className="font-semibold text-ink">{property.bestProgram}</span>.
              Compare programs on our{" "}
              <a href="/loan-comparison" className="text-brass-2 underline underline-offset-2">
                Loan Comparison Center
              </a>{" "}
              or estimate payments with the{" "}
              <a href="/calculators/sba-loan-calculator" className="text-brass-2 underline underline-offset-2">
                SBA Loan Calculator
              </a>.
            </div>
          </StaggerItem>
        </StaggerGroup>
        <Reveal direction="right" className="lg:sticky lg:top-28 lg:h-fit">
          <LoanScenarioForm title={`Finance a ${property.name} Purchase`} defaultIndustry={property.name} />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
