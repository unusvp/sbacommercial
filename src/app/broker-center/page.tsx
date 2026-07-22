import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Testimonials } from "@/components/site/testimonials";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export const metadata: Metadata = {
  title: "Broker Center | Become a Lending Partner",
  description: "Resources for mortgage brokers, commercial loan brokers, CPAs, attorneys, and business brokers who refer SBA financing.",
};

const benefits = [
  "Access to multiple lending sources",
  "Loan scenario reviews",
  "Dedicated account support",
  "Co-branded marketing materials",
  "Assistance with complex transactions",
  "Competitive commission program",
];

const resources = [
  { title: "Rate Updates", desc: "Weekly rate sheets across our SBA lending network." },
  { title: "Marketing Materials", desc: "Co-branded flyers and one-pagers for your clients." },
  { title: "Lending Programs", desc: "Full program guide across 7(a), 504, and USDA B&I." },
];

export default function BrokerCenterPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Broker Center</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Mortgage Brokers &amp; Referral Partners
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            We work with mortgage brokers, commercial loan brokers, CPAs,
            attorneys, business brokers, and financial professionals nationwide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="brass" size="lg" asChild>
              <Link href="/broker-center/apply">Become a Broker Partner</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/apply">Submit a Loan Scenario</Link>
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>Partner Benefits</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Why Partner With Us</h2>
        </Reveal>
        <StaggerGroup className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <StaggerItem key={b}>
              <div className="flex items-center gap-2.5 rounded-md border border-rule bg-card p-4 text-sm text-charcoal">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brass" /> {b}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="border-y border-rule bg-parchment-2 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Eyebrow>Broker Resources</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Tools to Support Your Pipeline</h2>
          </Reveal>
          <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-3">
            {resources.map((r) => (
              <StaggerItem key={r.title}>
                <HoverLift>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="font-display text-lg font-semibold text-ink">{r.title}</p>
                      <p className="mt-2 text-sm text-slate">{r.desc}</p>
                    </CardContent>
                  </Card>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>Broker Success Stories</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">What Our Partners Say</h2>
        </Reveal>
        <div className="mt-6"><Testimonials /></div>
      </section>

      <CtaBand
        title="Ready to Start Referring Deals?"
        description="Join our partner network and get access to loan scenario reviews within one business day."
        primaryLabel="Become a Broker Partner"
        primaryHref="/broker-center/apply"
      />
    </>
  );
}
