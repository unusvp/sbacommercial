import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { CalculatorEngine } from "@/components/site/calculator-engine";
import { calculators, getCalculator } from "@/lib/data/calculators";
import { Reveal } from "@/components/motion/reveal";

type PageParams = { calc: string };

export function generateStaticParams() {
  return calculators.map((c) => ({ calc: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { calc: slug } = await params;
  const c = getCalculator(slug);
  if (!c) return {};
  return { title: c.name, description: c.shortDescription };
}

export default async function CalculatorPage({ params }: { params: Promise<PageParams> }) {
  const { calc: slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) notFound();

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-14">
        <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{calc.category} Calculator</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {calc.name}
          </h1>
          <p className="mt-4 max-w-2xl text-slate">{calc.shortDescription}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <CalculatorEngine slug={calc.slug} />
      </section>

      <CtaBand title="Ready to Turn This Into a Real Quote?" description="Submit your scenario and a specialist will confirm actual terms based on your transaction." />
    </>
  );
}
