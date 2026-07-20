"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { formatCurrency, formatNumber } from "@/lib/utils";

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
        <span className="font-mono-num text-sm text-ink">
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
      <span className={`font-mono-num ${emphasize ? "text-xl font-semibold text-brass" : "text-sm text-parchment"}`}>
        {value}
      </span>
    </div>
  );
}

function ResultsPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-ink/10 bg-ink p-6 text-parchment sm:p-7">
      <p className="font-mono-num mb-2 text-[11px] uppercase tracking-widest text-parchment/50">
        Estimated Result
      </p>
      {children}
      <p className="mt-4 text-xs text-parchment/50">
        Estimate only. Actual terms depend on lender underwriting and program guidelines.
      </p>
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
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Loan Details</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Loan Amount" value={amount} onChange={setAmount} min={150000} max={10000000} step={10000} prefix="$" />
          <Field label="Interest Rate" value={rate} onChange={setRate} min={4} max={15} step={0.1} suffix="%" />
          <Field label="Term (Years)" value={years} onChange={setYears} min={1} max={25} step={1} suffix=" yrs" />
          {equipment && (
            <Field label="Residual / Balloon" value={balloonPct} onChange={setBalloonPct} min={0} max={40} step={1} suffix="%" />
          )}
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Estimated Monthly Payment" value={formatCurrency(payment)} emphasize />
        <ResultRow label="Total Interest Paid" value={formatCurrency(totalInterest)} />
        <ResultRow label="Total Paid Over Term" value={formatCurrency(totalPaid)} />
        {equipment && <ResultRow label="Residual / Balloon Payment" value={formatCurrency(balloon)} />}
      </ResultsPanel>
    </div>
  );
}

function DscrCalc() {
  const [noi, setNoi] = React.useState(350000);
  const [debtService, setDebtService] = React.useState(260000);
  const dscr = debtService > 0 ? noi / debtService : 0;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Cash Flow Inputs</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Annual Net Operating Income" value={noi} onChange={setNoi} min={0} max={5000000} step={5000} prefix="$" />
          <Field label="Annual Debt Service" value={debtService} onChange={setDebtService} min={1} max={5000000} step={5000} prefix="$" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Debt Service Coverage Ratio" value={`${dscr.toFixed(2)}x`} emphasize />
        <ResultRow label="Typical Lender Minimum" value="1.15x – 1.25x" />
        <ResultRow label={dscr >= 1.25 ? "Assessment" : "Assessment"} value={dscr >= 1.25 ? "Strong coverage" : dscr >= 1.15 ? "Meets typical minimum" : "Below typical minimum"} />
      </ResultsPanel>
    </div>
  );
}

function NoiCalc() {
  const [revenue, setRevenue] = React.useState(900000);
  const [opex, setOpex] = React.useState(560000);
  const noi = revenue - opex;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Property Income</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Gross Annual Revenue" value={revenue} onChange={setRevenue} min={0} max={10000000} step={5000} prefix="$" />
          <Field label="Annual Operating Expenses" value={opex} onChange={setOpex} min={0} max={10000000} step={5000} prefix="$" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Net Operating Income" value={formatCurrency(noi)} emphasize />
        <ResultRow label="Operating Expense Ratio" value={revenue > 0 ? `${((opex / revenue) * 100).toFixed(1)}%` : "—"} />
      </ResultsPanel>
    </div>
  );
}

function CapRateCalc() {
  const [noi, setNoi] = React.useState(340000);
  const [value, setValue] = React.useState(4500000);
  const capRate = value > 0 ? (noi / value) * 100 : 0;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Property Details</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Net Operating Income" value={noi} onChange={setNoi} min={0} max={5000000} step={5000} prefix="$" />
          <Field label="Property Value / Purchase Price" value={value} onChange={setValue} min={100000} max={50000000} step={10000} prefix="$" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Capitalization Rate" value={`${capRate.toFixed(2)}%`} emphasize />
      </ResultsPanel>
    </div>
  );
}

function LtvCalc() {
  const [loan, setLoan] = React.useState(2500000);
  const [value, setValue] = React.useState(3200000);
  const ltv = value > 0 ? (loan / value) * 100 : 0;
  const requiredEquity = Math.max(0, value - loan);
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Transaction Details</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Loan Amount" value={loan} onChange={setLoan} min={100000} max={50000000} step={10000} prefix="$" />
          <Field label="Property Value / Purchase Price" value={value} onChange={setValue} min={100000} max={50000000} step={10000} prefix="$" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Loan-to-Value Ratio" value={`${ltv.toFixed(1)}%`} emphasize />
        <ResultRow label="Implied Equity Injection" value={formatCurrency(requiredEquity)} />
      </ResultsPanel>
    </div>
  );
}

function DtiCalc() {
  const [debt, setDebt] = React.useState(6500);
  const [income, setIncome] = React.useState(18000);
  const dti = income > 0 ? (debt / income) * 100 : 0;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Monthly Figures</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Total Monthly Debt Payments" value={debt} onChange={setDebt} min={0} max={100000} step={100} prefix="$" />
          <Field label="Gross Monthly Income" value={income} onChange={setIncome} min={1} max={200000} step={500} prefix="$" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Debt-to-Income Ratio" value={`${dti.toFixed(1)}%`} emphasize />
        <ResultRow label="Typical Lender Comfort Zone" value="Under 43%" />
      </ResultsPanel>
    </div>
  );
}

function CashFlowCalc() {
  const [revenue, setRevenue] = React.useState(75000);
  const [expenses, setExpenses] = React.useState(48000);
  const [debtService, setDebtService] = React.useState(14000);
  const cashFlow = revenue - expenses - debtService;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Monthly Business Figures</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Monthly Revenue" value={revenue} onChange={setRevenue} min={0} max={1000000} step={500} prefix="$" />
          <Field label="Monthly Operating Expenses" value={expenses} onChange={setExpenses} min={0} max={1000000} step={500} prefix="$" />
          <Field label="Monthly Debt Service" value={debtService} onChange={setDebtService} min={0} max={200000} step={250} prefix="$" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Net Monthly Cash Flow" value={formatCurrency(cashFlow)} emphasize />
        <ResultRow label="Annualized Cash Flow" value={formatCurrency(cashFlow * 12)} />
      </ResultsPanel>
    </div>
  );
}

function ValuationCalc() {
  const [sde, setSde] = React.useState(320000);
  const [multiple, setMultiple] = React.useState(2.8);
  const valuation = sde * multiple;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Business Financials</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <Field label="Seller's Discretionary Earnings (SDE)" value={sde} onChange={setSde} min={0} max={5000000} step={5000} prefix="$" />
          <Field label="Industry Multiple" value={multiple} onChange={setMultiple} min={1} max={6} step={0.1} suffix="x" />
        </CardContent>
      </Card>
      <ResultsPanel>
        <ResultRow label="Estimated Business Valuation" value={formatCurrency(valuation)} emphasize />
      </ResultsPanel>
    </div>
  );
}
