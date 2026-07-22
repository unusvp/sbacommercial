import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { resources, getResource } from "@/lib/data/resources";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

type PageParams = { slug: string };

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  return { title: r.title, description: r.excerpt };
}

export default async function ResourceArticlePage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{resource.category} · {resource.ledgerCode}</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            {resource.title}
          </h1>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-slate">
            <Clock className="h-4 w-4" /> {resource.readTime} read
          </p>
        </Reveal>
      </section>

      <StaggerGroup as="article" className="mx-auto max-w-3xl space-y-10 px-4 py-16 sm:px-6 lg:px-8" amount={0.05}>
        {resource.body.map((section) => (
          <StaggerItem key={section.heading}>
            <h2 className="font-display text-2xl font-semibold text-ink">{section.heading}</h2>
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-slate">{p}</p>
              ))}
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <CtaBand />
    </>
  );
}
