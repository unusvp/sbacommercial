import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

const ledgerLines = [
  { code: "7(a)", desc: "Restaurant Group — Business Acquisition", amount: 1850000 },
  { code: "504", desc: "Industrial Fabricator — Owner-Occupied Facility", amount: 4750000 },
  { code: "7(a)", desc: "Family Medical Practice — Partner Buy-In", amount: 975000 },
  { code: "504", desc: "Express Car Wash — Ground-Up Construction", amount: 3400000 },
  { code: "B&I", desc: "Regional Distributor — Working Capital", amount: 2100000 },
];

export function LedgerHero() {
  return (
    <section className="relative overflow-hidden bg-ink text-parchment">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.15]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-28 lg:px-8">
        <div>
          <p className="font-mono-num text-xs uppercase tracking-[0.3em] text-brass">
            SBA 7(a) · SBA 504 · USDA B&amp;I
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            SBA Commercial Loans,
            <br />
            <span className="italic text-brass">Made Simple.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-parchment/80">
            Finance your business, purchase commercial real estate, or acquire an
            existing business — one application, a nationwide network of lenders.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="brass" size="lg" asChild>
              <Link href="/apply">
                Get Pre-Qualified <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outlineLight" size="lg" asChild>
              <Link href="/contact">Ask a Loan Specialist to Call</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-parchment/60">
            Free loan scenario review — no obligation.
          </p>
        </div>

        <div className="rounded-md border border-parchment/15 bg-ink-2/60 p-5 backdrop-blur-sm sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono-num text-[11px] uppercase tracking-widest text-parchment/50">
              Recent Loan Ledger
            </p>
            <p className="font-mono-num text-[11px] uppercase tracking-widest text-parchment/50">
              Illustrative
            </p>
          </div>
          <div>
            {ledgerLines.map((line) => (
              <div key={line.desc} className="ledger-row-dark flex items-center justify-between gap-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono-num rounded-sm border border-brass/40 px-1.5 py-0.5 text-[11px] text-brass">
                    {line.code}
                  </span>
                  <span className="text-sm text-parchment/85">{line.desc}</span>
                </div>
                <span className="font-mono-num shrink-0 text-sm text-parchment">
                  {formatCurrency(line.amount, { compact: true })}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-brass/30 pt-4">
            <span className="font-mono-num text-xs uppercase tracking-widest text-parchment/60">
              Total Financed (sample)
            </span>
            <span className="font-mono-num text-lg font-semibold text-brass">
              {formatCurrency(ledgerLines.reduce((a, b) => a + b.amount, 0), { compact: true })}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
