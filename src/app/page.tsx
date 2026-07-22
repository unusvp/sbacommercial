import Link from "next/link";
import { ArrowRight, Building2, Landmark, ShieldCheck, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LedgerHero } from "@/components/site/ledger-hero";
import { LedgerStrip } from "@/components/site/ledger-strip";
import { Eyebrow } from "@/components/site/eyebrow";
import { Testimonials } from "@/components/site/testimonials";
import { CtaBand } from "@/components/site/cta-band";
import { industries } from "@/lib/data/industries";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

const advantages = [
  "30+ Years of Commercial Lending Experience",
  "Access to Hundreds of Banks, Lenders, and Private Capital Sources Nationwide",
  "Specialists in SBA 7(a), SBA 504, & USDA Business & Industry (B&I)",
  "Fannie Mae, Freddie Mac, and FHA Commercial Loans",
  "Alternative Financing Solutions for Borrowers Who May Not Qualify",
  "Financing Available from $150,000 to $200 Million+",
  "Expertise in Business Acquisitions and Commercial Real Estate Financing",
  "One Simple Application to Access Multiple Lending Options",
  "Dedicated Commercial Loan Specialists for Fast Preliminary Loan Reviews",
  "Personalized Financing Strategies Based on Your Business Goals",
];

const process = [
  { step: "01", title: "Submit Your Scenario", desc: "Share your loan scenario or complete a full application for review." },
  { step: "02", title: "Team Review", desc: "Our team reviews your financing needs and supporting information." },
  { step: "03", title: "Letter of Intent", desc: "We evaluate suitable financing options and issue a Letter of Intent." },
  { step: "04", title: "Conditional Approval", desc: "Qualified borrowers receive conditional approval through underwriting." },
  { step: "05", title: "Closing & Support", desc: "Complete approval with ongoing support throughout the process." },
];

const featuredIndustries = industries.slice(0, 8);

export default function HomePage() {
  return (
    <>
      <LedgerHero />
      <LedgerStrip />

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal direction="left">
            <Eyebrow>Why Choose SBACommercialLoans.com</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              More Lending Options. More Expertise. Better Solutions.
            </h2>
            <p className="mt-4 text-slate">
              Unlike a single bank that offers only its own products, we evaluate your
              financing needs and help match qualified borrowers with lending
              solutions from our extensive nationwide network.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="default" asChild>
                <Link href="/apply">Get Pre-Qualified</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/about">Why Work With Us</Link>
              </Button>
            </div>
          </Reveal>
          <StaggerGroup className="rounded-md border border-rule bg-card" once amount={0.1}>
            {advantages.map((a, i) => (
              <StaggerItem key={a}>
                <div className="ledger-row flex items-start gap-4 px-5 py-4">
                  <span className="font-mono-num mt-0.5 text-xs text-brass">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-charcoal">{a}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Loan Programs */}
      <section className="border-y border-rule bg-parchment-2 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Eyebrow>SBA Loan Programs</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Financing Solutions for Every Stage of Your Business
            </h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2">
            <StaggerItem>
              <HoverLift>
                <Card className="flex h-full flex-col justify-between">
                  <CardContent className="pt-6">
                    <Badge variant="brass">SBA 7(a)</Badge>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                      SBA 7(a) Loans
                    </h3>
                    <p className="mt-2 text-sm text-slate">
                      The SBA&apos;s most flexible financing program for business
                      acquisitions, commercial real estate, working capital, equipment
                      purchases, partner buyouts, and business expansion.
                    </p>
                    <ul className="mt-4 space-y-1.5 text-sm text-charcoal">
                      {["Business acquisitions", "Commercial real estate", "Working capital", "Partner buyouts"].map((li) => (
                        <li key={li} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-brass" /> {li}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardContent className="pt-0">
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/sba-loans/7a">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </HoverLift>
            </StaggerItem>
            <StaggerItem>
              <HoverLift>
                <Card className="flex h-full flex-col justify-between">
                  <CardContent className="pt-6">
                    <Badge variant="ledger">SBA 504</Badge>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                      SBA 504 Loans
                    </h3>
                    <p className="mt-2 text-sm text-slate">
                      Designed for owner-occupied commercial real estate and major
                      equipment purchases, with long-term fixed-rate financing.
                    </p>
                    <ul className="mt-4 space-y-1.5 text-sm text-charcoal">
                      {["Office buildings", "Medical facilities", "Manufacturing & warehouses", "Large equipment"].map((li) => (
                        <li key={li} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-ledger" /> {li}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardContent className="pt-0">
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/sba-loans/504">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </HoverLift>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Industries We Finance</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Specialized Financing Across Multiple Industries
            </h2>
          </div>
          <Button variant="link" asChild>
            <Link href="/business-loans">
              View All Industries <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
        <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredIndustries.map((ind) => (
            <StaggerItem key={ind.slug}>
              <HoverLift lift={3}>
                <Link
                  href={`/business-loans/${ind.slug}`}
                  className="group block rounded-md border border-rule bg-card p-5 transition-colors hover:border-brass"
                >
                  <span className="font-mono-num text-xs text-brass-2">{ind.ledgerCode}</span>
                  <p className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-brass-2">
                    {ind.name}
                  </p>
                  <p className="mt-1 text-xs text-slate">{ind.category}</p>
                </Link>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Business Acquisition */}
      <section className="border-y border-rule bg-ink py-20 text-parchment">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal direction="left">
            <Eyebrow dark>Buying a Business?</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Business Acquisition Financing Specialists
            </h2>
            <p className="mt-4 text-parchment/75">
              Our specialists can help structure financing for acquisitions across
              many industries — restaurants, hotels, medical practices, franchises,
              and manufacturing companies.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {["Business purchase financing", "Real estate acquisition", "Equipment financing", "Seller financing coordination"].map((f) => (
                <div key={f} className="ledger-row-dark py-3 text-sm text-parchment/85">
                  {f}
                </div>
              ))}
            </div>
            <Button variant="brass" size="lg" className="mt-8" asChild>
              <Link href="/business-loans">Explore Business Acquisition Loans</Link>
            </Button>
          </Reveal>
          <StaggerGroup className="grid grid-cols-2 gap-4">
            {[
              { icon: Building2, label: "Commercial Real Estate" },
              { icon: Users2, label: "Partner Buyout" },
              { icon: Landmark, label: "Working Capital" },
              { icon: ShieldCheck, label: "Franchise Purchase" },
            ].map(({ icon: Icon, label }) => (
              <StaggerItem key={label}>
                <HoverLift lift={3}>
                  <div className="rounded-md border border-parchment/15 p-6">
                    <Icon className="h-6 w-6 text-brass" />
                    <p className="mt-3 text-sm font-medium">{label}</p>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <Eyebrow>Our Process</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Simple. Transparent. Efficient.
          </h2>
        </Reveal>
        <StaggerGroup className="mt-10 grid gap-px overflow-hidden rounded-md border border-rule bg-rule sm:grid-cols-5">
          {process.map((p) => (
            <StaggerItem key={p.step}>
              <div className="h-full bg-card p-6">
                <span className="font-mono-num text-2xl text-brass">{p.step}</span>
                <p className="mt-3 font-display text-base font-semibold text-ink">{p.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Testimonials */}
      <section className="border-y border-rule bg-parchment-2 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Eyebrow>Success Stories</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Borrowers Who Closed With Us
            </h2>
          </Reveal>
          <div className="mt-10">
            <Testimonials />
          </div>
          <Reveal className="mt-8">
            <Button variant="link" asChild>
              <Link href="/success-stories">
                View All Success Stories <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Broker teaser */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="grid items-center gap-10 rounded-md border border-rule bg-card p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <Eyebrow>Mortgage Brokers &amp; Referral Partners</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink">
              Become a Lending Partner
            </h2>
            <p className="mt-4 text-slate">
              We work with mortgage brokers, commercial loan brokers, CPAs,
              attorneys, business brokers, and financial professionals nationwide —
              with dedicated account support and co-branded marketing materials.
            </p>
            <Button variant="ledger" size="lg" className="mt-6" asChild>
              <Link href="/broker-center">Become a Broker Partner</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {["Access to multiple lending sources", "Loan scenario reviews", "Dedicated account support", "Assistance with complex transactions"].map((f) => (
              <div key={f} className="rounded-sm border border-rule px-4 py-4 text-charcoal">
                {f}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
