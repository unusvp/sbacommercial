import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/eyebrow";
import { LedgerStrip } from "@/components/site/ledger-strip";
import { CtaBand } from "@/components/site/cta-band";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Users, Globe2, Award } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn who we are, our lending philosophy, our nationwide lending network, and the industries we serve.",
};

const values = [
  { icon: ShieldCheck, title: "Transparent Guidance", desc: "We explain every fee, timeline, and requirement in plain language — no surprises at closing." },
  { icon: Users, title: "Borrower-First Matching", desc: "We match your scenario to the lender best suited to it, not the other way around." },
  { icon: Globe2, title: "Nationwide Reach", desc: "Access to hundreds of banks, CDCs, and private capital sources across all 50 states." },
  { icon: Award, title: "Decades of Expertise", desc: "30+ years of combined commercial lending experience across every major industry." },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>About Us</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Who We Are
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            SBACommercialLoans.com is operated by Commercial Lending USA — a
            Correspondent Lender, Table Funded Lender, Private Investor, and Super
            Broker providing access to a nationwide network of SBA lenders, banks,
            and private capital sources.
          </p>
        </Reveal>
      </section>

      <LedgerStrip />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>Lending Philosophy</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Why Work With Us</h2>
        </Reveal>
        <StaggerGroup className="mt-6 grid gap-6 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, desc }) => (
            <StaggerItem key={title}>
              <HoverLift>
                <Card>
                  <CardContent className="pt-6">
                    <Icon className="h-6 w-6 text-brass" />
                    <p className="mt-3 font-display text-lg font-semibold text-ink">{title}</p>
                    <p className="mt-2 text-sm text-slate">{desc}</p>
                  </CardContent>
                </Card>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="border-y border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Our Lending Network</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
            Hundreds of Lending Sources, One Application
          </h2>
          <p className="mt-4 max-w-3xl text-slate">
            As a Correspondent Lender, Table Funded Lender, Private Investor, and
            Super Broker, we maintain relationships with community banks, regional
            banks, Certified Development Companies (CDCs), credit unions, and
            private capital sources across the country — so your application is
            evaluated against the widest possible set of options, not just one
            institution&apos;s appetite.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>Industries We Serve</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Broad Industry Expertise</h2>
          <p className="mt-4 max-w-3xl text-slate">
            From restaurants and hotels to manufacturing, healthcare, and franchise
            operations, our team has structured financing across nearly every
            industry the SBA supports. Browse our{" "}
            <a href="/business-loans" className="text-brass-2 underline underline-offset-2">
              full industry list
            </a>{" "}
            to see specific guidance for your business.
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
