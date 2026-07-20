export type CalculatorMeta = {
  slug: string;
  name: string;
  ledgerCode: string;
  shortDescription: string;
  category: string;
};

export const calculators: CalculatorMeta[] = [
  { slug: "sba-loan-calculator", name: "SBA Loan Calculator", ledgerCode: "CALC-01", shortDescription: "Estimate monthly payments and total interest across common SBA loan terms.", category: "Core" },
  { slug: "monthly-payment-calculator", name: "Monthly Payment Calculator", ledgerCode: "CALC-02", shortDescription: "Calculate principal and interest payments for any commercial loan amount, rate, and term.", category: "Core" },
  { slug: "dscr-calculator", name: "DSCR Calculator", ledgerCode: "CALC-03", shortDescription: "Determine your Debt Service Coverage Ratio, the primary metric lenders use to size your loan.", category: "Underwriting" },
  { slug: "noi-calculator", name: "NOI Calculator", ledgerCode: "CALC-04", shortDescription: "Calculate Net Operating Income for income-producing commercial property.", category: "Real Estate" },
  { slug: "cap-rate-calculator", name: "Cap Rate Calculator", ledgerCode: "CALC-05", shortDescription: "Estimate capitalization rate to evaluate commercial real estate investment returns.", category: "Real Estate" },
  { slug: "loan-to-value-calculator", name: "Loan-to-Value Calculator", ledgerCode: "CALC-06", shortDescription: "Calculate LTV ratio to understand your required equity injection.", category: "Underwriting" },
  { slug: "debt-to-income-calculator", name: "Debt-to-Income Calculator", ledgerCode: "CALC-07", shortDescription: "Assess personal or business debt obligations relative to income.", category: "Underwriting" },
  { slug: "cash-flow-calculator", name: "Cash Flow Calculator", ledgerCode: "CALC-08", shortDescription: "Project monthly business cash flow after debt service and operating expenses.", category: "Underwriting" },
  { slug: "business-valuation-calculator", name: "Business Valuation Calculator", ledgerCode: "CALC-09", shortDescription: "Get a rough SDE-multiple valuation estimate for an acquisition target.", category: "Acquisition" },
  { slug: "equipment-loan-calculator", name: "Equipment Loan Calculator", ledgerCode: "CALC-10", shortDescription: "Estimate payments for equipment financing with residual/balloon options.", category: "Core" },
];

export function getCalculator(slug: string) {
  return calculators.find((c) => c.slug === slug);
}
