"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet, Percent, Gauge as GaugeIcon, Building2, Scale, TrendingUp,
  Landmark, PiggyBank, Boxes, Truck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { formatCurrency, formatNumber } from "@/lib/utils";

function IconBadge({ icon: Icon }: { icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-rule bg-parchment-2 text-brass">
      <Icon className="h-5 w-5" />
    </div>
  );
}

function CalcCard({
  icon, title, children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-3">
        <IconBadge icon={icon} />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">{children}</CardContent>
    </Card>
  );
}

function Field({
  label, value, onChange, min, max, step, prefix, suffix,
}: {
  label: string; value: number; onChange: (v: number) => void;
  min: number; max: number; step: number; prefix?: string; suffix?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <span className="font-mono-num rounded-sm bg-parchment-2 px-2 py-0.5 text-sm text-ink">
          {prefix}{formatNumber(value)}{suffix}
        </span>
      </div>
      <Slider
        min={min} max={max} step={step} value={[value]}
        onValueChange={([v]) => onChange(v)}
      />
      <Input
        type="number" value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="h-9"
      />
    </div>
  );
}

function ResultRow({ label, value, emphasize }: { label: string; value: string; emphasize?: boolean }) {
  return (
    <div className="ledger-row-dark flex items-center justify-between py-3.5">
      <span className="text-sm text-parchment/80">{label}</span>
      <span className={`font-mono-num overflow-hidden ${emphasize ? "text-xl font-semibold text-brass" : "text-sm text-parchment"}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

type Zone = { limit: number; color: string; label: string; text: string };

function RatioGauge({ value, max, zones }: { value: number; max: number; zones: Zone[] }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const zone = zones.find((z) => value <= z.limit) ?? zones[zones.length - 1];

  return (
    <div className="mt-1 pb-1">
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-parchment/10">
        <div className="absolute inset-0 flex">
          {zones.map((z, i) => {
            const prevLimit = i === 0 ? 0 : zones[i - 1].limit;
            const width = ((Math.min(z.limit, max) - prevLimit) / max) * 100;
            return <div key={i} className={z.color} style={{ width: `${Math.max(0, width)}%` }} />;
          })}
        </div>
        <motion.div
          className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-ink bg-parchment shadow"
          animate={{ left: `calc(${pct}% - 7px)` }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        />
      </div>
      <p className={`mt-2.5 text-xs font-medium ${zone.text}`}>{zone.label}</p>
    </div>
  );
}

function amortPayment(principal: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function CalculatorEngine({ slug }: { slug: string }) {
  switch (slug) {
    case "sba-loan-calculator":
    case "monthly-payment-calculator":
      return <LoanPaymentCalc equipment={false} />;
    case "equipment-loan-calculator":
      return <LoanPaymentCalc equipment />;
    case "dscr-calculator":
      return <DscrCalc />;
    case "noi-calculator":
      return <NoiCalc />;
    case "cap-rate-calculator":
      return <CapRateCalc />;
    case "loan-to-value-calculator":
      return <LtvCalc />;
    case "debt-to-income-calculator":
      return <DtiCalc />;
    case "cash-flow-calculator":
      return <CashFlowCalc />;
    case "business-valuation-calculator":
      return <ValuationCalc />;
    default:
      return null;
  }
}

function LoanPaymentCalc({ equipment }: { equipment: boolean }) {
  const [amount, setAmount] = React.useState(1000000);
  const [rate, setRate] = React.useState(9.5);
  const [years, setYears] = React.useState(equipment ? 7 : 10);
  const [balloonPct, setBalloonPct] = React.useState(equipment ? 20 : 0);

  const balloon = amount * (balloonPct / 100);
  const financedForPayment = amount - balloon;
  const payment = amortPayment(financedForPayment, rate, years);
  const totalPaid = payment * years * 12 + balloon;
  const totalInterest = totalPaid - amount;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={equipment ? Truck : Wallet} title="Loan Details">
        <Field label="Loan Amount" value={amount} onChange={setAmount} min={150000} max={10000000} step={10000} prefix="$" />
        <Field label="Interest Rate" value={rate} onChange={setRate} min={4} max={15} step={0.1} suffix="%" />
        <Field label="Term (Years)" value={years} onChange={setYears} min={1} max={25} step={1} suffix=" yrs" />
        {equipment && (
          <Field label="Residual / Balloon" value={balloonPct} onChange={setBalloonPct} min={0} max={40} step={1} suffix="%" />
        )}
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Estimated Monthly Payment" value={formatCurrency(payment)} emphasize />
          <ResultRow label="Total Interest Paid" value={formatCurrency(totalInterest)} />
          <ResultRow label="Total Paid Over Term" value={formatCurrency(totalPaid)} />
          {equipment && <ResultRow label="Residual / Balloon Payment" value={formatCurrency(balloon)} />}
        </ResultsPanel>
      </div>
    </div>
  );
}

function DscrCalc() {
  const [noi, setNoi] = React.useState(350000);
  const [debtService, setDebtService] = React.useState(260000);
  const dscr = debtService > 0 ? noi / debtService : 0;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={GaugeIcon} title="Cash Flow Inputs">
        <Field label="Annual Net Operating Income" value={noi} onChange={setNoi} min={0} max={5000000} step={5000} prefix="$" />
        <Field label="Annual Debt Service" value={debtService} onChange={setDebtService} min={1} max={5000000} step={5000} prefix="$" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Debt Service Coverage Ratio" value={`${dscr.toFixed(2)}x`} emphasize />
          <ResultRow label="Typical Lender Minimum" value="1.15x – 1.25x" />
          <RatioGauge
            value={dscr}
            max={2}
            zones={[
              { limit: 1.15, color: "bg-red-500/70", label: "Below typical minimum — most lenders want 1.15x+", text: "text-red-400" },
              { limit: 1.25, color: "bg-amber-500/70", label: "Meets typical minimum, on the lighter side", text: "text-amber-400" },
              { limit: 2, color: "bg-emerald-500/70", label: "Strong coverage", text: "text-emerald-400" },
            ]}
          />
        </ResultsPanel>
      </div>
    </div>
  );
}

function NoiCalc() {
  const [revenue, setRevenue] = React.useState(900000);
  const [opex, setOpex] = React.useState(560000);
  const noi = revenue - opex;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={Building2} title="Property Income">
        <Field label="Gross Annual Revenue" value={revenue} onChange={setRevenue} min={0} max={10000000} step={5000} prefix="$" />
        <Field label="Annual Operating Expenses" value={opex} onChange={setOpex} min={0} max={10000000} step={5000} prefix="$" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Net Operating Income" value={formatCurrency(noi)} emphasize />
          <ResultRow label="Operating Expense Ratio" value={revenue > 0 ? `${((opex / revenue) * 100).toFixed(1)}%` : "—"} />
        </ResultsPanel>
      </div>
    </div>
  );
}

function CapRateCalc() {
  const [noi, setNoi] = React.useState(340000);
  const [value, setValue] = React.useState(4500000);
  const capRate = value > 0 ? (noi / value) * 100 : 0;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={TrendingUp} title="Property Details">
        <Field label="Net Operating Income" value={noi} onChange={setNoi} min={0} max={5000000} step={5000} prefix="$" />
        <Field label="Property Value / Purchase Price" value={value} onChange={setValue} min={100000} max={50000000} step={10000} prefix="$" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Capitalization Rate" value={`${capRate.toFixed(2)}%`} emphasize />
          <ResultRow label="Typical Commercial Range" value="5% – 10%" />
        </ResultsPanel>
      </div>
    </div>
  );
}

function LtvCalc() {
  const [loan, setLoan] = React.useState(2500000);
  const [value, setValue] = React.useState(3200000);
  const ltv = value > 0 ? (loan / value) * 100 : 0;
  const requiredEquity = Math.max(0, value - loan);
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={Scale} title="Transaction Details">
        <Field label="Loan Amount" value={loan} onChange={setLoan} min={100000} max={50000000} step={10000} prefix="$" />
        <Field label="Property Value / Purchase Price" value={value} onChange={setValue} min={100000} max={50000000} step={10000} prefix="$" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Loan-to-Value Ratio" value={`${ltv.toFixed(1)}%`} emphasize />
          <ResultRow label="Implied Equity Injection" value={formatCurrency(requiredEquity)} />
          <RatioGauge
            value={ltv}
            max={100}
            zones={[
              { limit: 80, color: "bg-emerald-500/70", label: "Comfortably within typical lender limits", text: "text-emerald-400" },
              { limit: 90, color: "bg-amber-500/70", label: "Within range, but at the higher end", text: "text-amber-400" },
              { limit: 100, color: "bg-red-500/70", label: "Above typical LTV limits for most programs", text: "text-red-400" },
            ]}
          />
        </ResultsPanel>
      </div>
    </div>
  );
}

function DtiCalc() {
  const [debt, setDebt] = React.useState(6500);
  const [income, setIncome] = React.useState(18000);
  const dti = income > 0 ? (debt / income) * 100 : 0;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={PiggyBank} title="Monthly Figures">
        <Field label="Total Monthly Debt Payments" value={debt} onChange={setDebt} min={0} max={100000} step={100} prefix="$" />
        <Field label="Gross Monthly Income" value={income} onChange={setIncome} min={1} max={200000} step={500} prefix="$" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Debt-to-Income Ratio" value={`${dti.toFixed(1)}%`} emphasize />
          <ResultRow label="Typical Lender Comfort Zone" value="Under 43%" />
          <RatioGauge
            value={dti}
            max={60}
            zones={[
              { limit: 36, color: "bg-emerald-500/70", label: "Comfortably within typical guidelines", text: "text-emerald-400" },
              { limit: 43, color: "bg-amber-500/70", label: "Within range, but at the higher end", text: "text-amber-400" },
              { limit: 60, color: "bg-red-500/70", label: "Above typical lender comfort zone", text: "text-red-400" },
            ]}
          />
        </ResultsPanel>
      </div>
    </div>
  );
}

function CashFlowCalc() {
  const [revenue, setRevenue] = React.useState(75000);
  const [expenses, setExpenses] = React.useState(48000);
  const [debtService, setDebtService] = React.useState(14000);
  const cashFlow = revenue - expenses - debtService;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={Landmark} title="Monthly Business Figures">
        <Field label="Monthly Revenue" value={revenue} onChange={setRevenue} min={0} max={1000000} step={500} prefix="$" />
        <Field label="Monthly Operating Expenses" value={expenses} onChange={setExpenses} min={0} max={1000000} step={500} prefix="$" />
        <Field label="Monthly Debt Service" value={debtService} onChange={setDebtService} min={0} max={200000} step={250} prefix="$" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Net Monthly Cash Flow" value={formatCurrency(cashFlow)} emphasize />
          <ResultRow label="Annualized Cash Flow" value={formatCurrency(cashFlow * 12)} />
        </ResultsPanel>
      </div>
    </div>
  );
}

function ValuationCalc() {
  const [sde, setSde] = React.useState(320000);
  const [multiple, setMultiple] = React.useState(2.8);
  const valuation = sde * multiple;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <CalcCard icon={Boxes} title="Business Financials">
        <Field label="Seller's Discretionary Earnings (SDE)" value={sde} onChange={setSde} min={0} max={5000000} step={5000} prefix="$" />
        <Field label="Industry Multiple" value={multiple} onChange={setMultiple} min={1} max={6} step={0.1} suffix="x" />
      </CalcCard>
      <div className="lg:sticky lg:top-24">
        <ResultsPanel>
          <ResultRow label="Estimated Business Valuation" value={formatCurrency(valuation)} emphasize />
        </ResultsPanel>
      </div>
    </div>
  );
}

function ResultsPanel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-md border border-ink/10 bg-ink p-6 text-parchment sm:p-7"
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="font-mono-num text-[11px] uppercase tracking-widest text-parchment/50">
          Estimated Result
        </p>
        <Percent className="h-4 w-4 text-brass/70" />
      </div>
      {children}
      <p className="mt-4 text-xs text-parchment/50">
        Estimate only. Actual terms depend on lender underwriting and program guidelines.
      </p>
    </motion.div>
  );
}
