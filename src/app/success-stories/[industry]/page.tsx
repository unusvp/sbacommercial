import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Quote } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Card, CardContent } from "@/components/ui/card";
import { industries, getIndustry } from "@/lib/data/industries";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

type PageParams = { industry: string };

export function generateStaticParams() {
  return industries.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { industry: slug } = await params;
  const i = getIndustry(slug);
  if (!i) return {};
  return { title: `${i.name} Success Story` };
}

export default async function SuccessStoryPage({ params }: { params: Promise<PageParams> }) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  const { successStory } = industry;

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{industry.category} Success Story</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            {successStory.name}
          </h1>
          <p className="mt-2 text-slate">{successStory.location}</p>
        </Reveal>
      </section>

      <Reveal as="section" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="border-ledger/30 bg-ledger/5">
          <CardContent className="pt-8">
            <Quote className="h-8 w-8 text-ledger" />
            <p className="mt-4 font-display text-2xl leading-snug text-ink">
              &ldquo;{successStory.quote}&rdquo;
            </p>
            <p className="mt-6 font-mono-num text-lg text-ledger">
              {formatCurrency(successStory.amount, { compact: true })} financed
            </p>
          </CardContent>
        </Card>
        <p className="mt-8 leading-relaxed text-slate">
          Like many {industry.name.toLowerCase()} borrowers, {successStory.name}
          worked with a dedicated commercial loan specialist to structure financing
          around the specific challenges of the {industry.category.toLowerCase()}
          sector — from {industry.challenges[0].toLowerCase()} to {industry.challenges[1]?.toLowerCase()}.
        </p>
        <Link href={`/business-loans/${industry.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brass-2">
          See {industry.name} Financing Details <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </Reveal>

      <CtaBand />
    </>
  );
}
