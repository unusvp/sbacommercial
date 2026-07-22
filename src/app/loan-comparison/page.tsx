import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/eyebrow";
import { CtaBand } from "@/components/site/cta-band";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Loan Comparison Center",
  description: "Compare SBA 7(a), SBA 504, conventional, USDA, and private financing side by side.",
};

const comparisons = [
  {
    title: "SBA 7(a) vs SBA 504",
    rows: [
      ["Best For", "Business acquisition, working capital, mixed-use", "Owner-occupied real estate, major equipment"],
      ["Max Loan Amount", "$5,000,000", "Varies — often $5.5M+ debenture, larger with bank portion"],
      ["Down Payment", "0% – 20%", "10% – 20%"],
      ["Rate Type", "Typically variable", "Fixed on CDC portion"],
    ],
    colA: "SBA 7(a)",
    colB: "SBA 504",
  },
  {
    title: "SBA vs Conventional Loans",
    rows: [
      ["Down Payment", "10% – 20% typical", "20% – 35% typical"],
      ["Term Length", "Up to 25 years (real estate)", "Often 5 – 20 years"],
      ["Collateral Flexibility", "More flexible, partial SBA guarantee", "Stricter collateral coverage requirements"],
      ["Approval Speed", "45 – 120 days typical", "Can be faster for strong existing bank relationships"],
    ],
    colA: "SBA Loan",
    colB: "Conventional",
  },
  {
    title: "SBA vs USDA B&I Loans",
    rows: [
      ["Eligible Locations", "Nationwide", "Primarily rural areas (population limits apply)"],
      ["Guarantee Agency", "U.S. Small Business Administration", "USDA Rural Development"],
      ["Typical Use", "Broad range of small business purposes", "Rural business & industry development"],
    ],
    colA: "SBA",
    colB: "USDA B&I",
  },
  {
    title: "SBA vs Private / Hard Money Lending",
    rows: [
      ["Rate", "Lower, government-backed pricing", "Higher, reflects lender risk"],
      ["Term", "Longer amortization, up to 25 years", "Often short-term (6 – 36 months)"],
      ["Speed", "45 – 120 days typical", "Can close in days to a few weeks"],
      ["Best Use Case", "Long-term acquisition or real estate financing", "Bridge financing or time-sensitive deals"],
    ],
    colA: "SBA",
    colB: "Private / Hard Money",
  },
];

export default function LoanComparisonPage() {
  return (
    <>
      <section className="border-b border-rule bg-parchment-2 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Loan Comparison Center</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
            Compare Your Financing Options
          </h1>
          <p className="mt-4 max-w-2xl text-slate">
            Every financing structure trades off rate, speed, down payment, and
            flexibility differently. Here&apos;s how the major options stack up.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl space-y-14 px-4 py-16 sm:px-6 lg:px-8">
        {comparisons.map((c) => (
          <Reveal key={c.title} amount={0.1}>
            <h2 className="font-display text-2xl font-semibold text-ink">{c.title}</h2>
            <div className="mt-4 overflow-hidden rounded-md border border-rule">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Factor</TableHead>
                    <TableHead>{c.colA}</TableHead>
                    <TableHead>{c.colB}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {c.rows.map((row) => (
                    <TableRow key={row[0]}>
                      <TableCell className="font-medium text-ink">{row[0]}</TableCell>
                      <TableCell className="text-slate">{row[1]}</TableCell>
                      <TableCell className="text-slate">{row[2]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Reveal>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
