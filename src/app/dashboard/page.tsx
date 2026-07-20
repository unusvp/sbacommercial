"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, FileText, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/lib/auth/mock-auth";
import { Eyebrow } from "@/components/site/eyebrow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

const statusVariant: Record<string, "outline" | "brass" | "ledger"> = {
  "Under Review": "outline",
  "Letter of Intent Issued": "brass",
  "Conditional Approval": "ledger",
};

const mockScenarios = [
  { id: "LN-10231", purpose: "Business Acquisition", industry: "Restaurant", amount: 1250000, status: "Under Review" },
  { id: "LN-10198", purpose: "Commercial Real Estate", industry: "Medical Office", amount: 2400000, status: "Letter of Intent Issued" },
  { id: "LN-10154", purpose: "Equipment", industry: "Manufacturing", amount: 480000, status: "Conditional Approval" },
];

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center text-slate sm:px-6 lg:px-8">
        Loading your dashboard…
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="h-6 w-6 text-brass" />
        <Eyebrow>Dashboard</Eyebrow>
      </div>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
        Welcome back, {user.name.split(" ")[0]}
      </h1>
      <p className="mt-2 text-slate">
        {user.role === "broker" ? "Broker Partner Account" : "Borrower Account"}
        {user.company ? ` · ${user.company}` : ""}
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="pt-6"><p className="font-mono-num text-2xl font-semibold text-ink">{mockScenarios.length}</p><p className="text-xs uppercase tracking-wide text-slate">Active Scenarios</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="font-mono-num text-2xl font-semibold text-ink">{formatCurrency(mockScenarios.reduce((a, s) => a + s.amount, 0), { compact: true })}</p><p className="text-xs uppercase tracking-wide text-slate">Total Requested</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="font-mono-num text-2xl font-semibold text-ink">1</p><p className="text-xs uppercase tracking-wide text-slate">In Conditional Approval</p></CardContent></Card>
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink">Your Loan Scenarios</h2>
          <Button variant="outline" size="sm" asChild>
            <Link href="/apply">
              New Scenario <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-5 overflow-hidden rounded-md border border-rule bg-card">
          {mockScenarios.map((s) => (
            <div key={s.id} className="ledger-row flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <div className="flex items-center gap-4">
                <FileText className="h-4 w-4 text-brass" />
                <div>
                  <p className="font-mono-num text-xs text-slate">{s.id}</p>
                  <p className="font-display text-base font-medium text-ink">{s.purpose} — {s.industry}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-mono-num text-sm text-ink">{formatCurrency(s.amount, { compact: true })}</span>
                <Badge variant={statusVariant[s.status]}>{s.status}</Badge>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate">Sample data shown for demonstration purposes.</p>
      </div>

      <div className="mt-12">
        <CardHeader className="px-0">
          <CardTitle>Quick Links</CardTitle>
        </CardHeader>
        <div className="grid gap-3 sm:grid-cols-3">
          <Link href="/calculators" className="rounded-md border border-rule bg-card p-5 text-sm font-medium text-ink hover:border-brass">Run a Calculator</Link>
          <Link href="/resources" className="rounded-md border border-rule bg-card p-5 text-sm font-medium text-ink hover:border-brass">Browse Resources</Link>
          <Link href="/contact" className="rounded-md border border-rule bg-card p-5 text-sm font-medium text-ink hover:border-brass">Talk to a Specialist</Link>
        </div>
      </div>
    </section>
  );
}
