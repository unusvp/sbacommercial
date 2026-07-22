import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Badge } from "@/components/ui/badge";
import { propertyTypes } from "@/lib/data/properties";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "Commercial Real Estate Financing by Property Type",
  description: "SBA 7(a) and 504 financing for owner-occupied commercial real estate — office, retail, industrial, hospitality, and more.",
};

export default function CrePage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Commercial Real Estate</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Commercial Real Estate Financing by Property Type
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            SBA 7(a) and SBA 504 loans finance owner-occupied commercial real
            estate across nearly every property type. Browse the guidance below to
            find yours.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {propertyTypes.map((p) => (
            <StaggerItem key={p.slug}>
              <HoverLift>
                <Link
                  href={`/commercial-real-estate/${p.slug}`}
                  className="group flex h-full flex-col justify-between rounded-md border border-rule bg-card p-6 transition-colors hover:border-brass"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-xs text-brass-2">{p.ledgerCode}</span>
                      <Badge variant="outline">{p.bestProgram}</Badge>
                    </div>
                    <p className="mt-3 font-display text-xl font-semibold text-ink group-hover:text-brass-2">
                      {p.name}
                    </p>
                    <p className="mt-2 text-sm text-slate">{p.summary}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-rule pt-4">
                    <span className="font-mono-num text-xs text-slate">
                      {formatCurrency(p.typicalLoanRange[0], { compact: true })} – {formatCurrency(p.typicalLoanRange[1], { compact: true })}
                    </span>
                    <ArrowRight className="h-4 w-4 text-brass opacity-0 transition-opacity group-hover:opacity-100" />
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
