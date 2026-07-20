import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { CalculatorEngine } from "@/components/site/calculator-engine";
import { calculators, getCalculator } from "@/lib/data/calculators";

export function generateStaticParams() {
  return calculators.map((c) => ({ calc: c.slug }));
}

export function generateMetadata({ params }: { params: { calc: string } }): Metadata {
  const c = getCalculator(params.calc);
  if (!c) return {};
  return { title: c.name, description: c.shortDescription };
}

export default function CalculatorPage({ params }: { params: { calc: string } }) {
  const calc = getCalculator(params.calc);
  if (!calc) notFound();

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{calc.category} Calculator</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {calc.name}
          </h1>
          <p className="mt-4 max-w-2xl text-slate">{calc.shortDescription}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <CalculatorEngine slug={calc.slug} />
      </section>

      <CtaBand title="Ready to Turn This Into a Real Quote?" description="Submit your scenario and a specialist will confirm actual terms based on your transaction." />
    </>
  );
}
