export type Resource = {
  slug: string;
  title: string;
  ledgerCode: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: { heading: string; paragraphs: string[] }[];
};

export const resources: Resource[] = [
  {
    slug: "sba-glossary",
    title: "SBA Glossary: Key Terms Every Borrower Should Know",
    ledgerCode: "RES-01",
    category: "Reference",
    readTime: "8 min",
    excerpt: "Plain-English definitions for the SBA terminology you'll encounter throughout the loan process, from CDC to debenture to equity injection.",
    body: [
      { heading: "Loan Structure Terms", paragraphs: [
        "Debenture: The bond issued and sold by a Certified Development Company (CDC) to fund the SBA-guaranteed portion of a 504 loan.",
        "Equity Injection: The portion of total project cost the borrower contributes in cash or qualifying assets, distinct from borrowed funds.",
        "Guaranty Fee: A fee paid to the SBA, based on the guaranteed portion of the loan, that funds the program at no direct cost to taxpayers.",
      ]},
      { heading: "Parties to the Transaction", paragraphs: [
        "Certified Development Company (CDC): A nonprofit organization certified by the SBA to package and service 504 loans in partnership with a bank.",
        "Preferred Lender (PLP): A lender authorized to make final credit decisions on SBA loans without prior SBA review, generally resulting in faster approvals.",
      ]},
    ],
  },
  {
    slug: "sba-loan-checklist",
    title: "The SBA Loan Application Checklist",
    ledgerCode: "RES-02",
    category: "Reference",
    readTime: "6 min",
    excerpt: "A ledger-style checklist of the documents most lenders request before they'll issue a Letter of Intent.",
    body: [
      { heading: "Financial Documents", paragraphs: [
        "Three years of business and personal tax returns, a trailing twelve-month profit and loss statement, and a current business balance sheet form the financial core of most applications.",
        "Personal financial statements from every owner holding 20% or more of the business are also standard requirements.",
      ]},
      { heading: "Transaction Documents", paragraphs: [
        "For acquisitions, expect to provide the purchase agreement, a business valuation or appraisal, and a schedule of assets included in the sale.",
        "For real estate transactions, an appraisal, environmental Phase I report, and title commitment are typically required before closing.",
      ]},
    ],
  },
  {
    slug: "sba-closing-costs",
    title: "Understanding SBA Closing Costs",
    ledgerCode: "RES-03",
    category: "Reference",
    readTime: "5 min",
    excerpt: "A breakdown of the guaranty fee, packaging fee, appraisal, environmental, and legal costs that make up total closing costs.",
    body: [
      { heading: "What's Typically Included", paragraphs: [
        "SBA closing costs generally include the SBA guaranty fee, lender packaging or underwriting fees, third-party report costs (appraisal, environmental, business valuation), and legal fees.",
        "Many of these costs can be financed into the loan amount rather than paid out of pocket, subject to lender policy and SBA guidelines.",
      ]},
    ],
  },
  {
    slug: "sba-environmental-reports",
    title: "SBA Environmental Reports Explained",
    ledgerCode: "RES-04",
    category: "Real Estate",
    readTime: "6 min",
    excerpt: "When a Phase I is required, what triggers a Phase II, and how environmental review timelines affect your closing date.",
    body: [
      { heading: "Phase I Environmental Site Assessments", paragraphs: [
        "Most SBA real estate transactions require a Phase I Environmental Site Assessment to identify potential contamination risk based on the property's history and current use.",
        "Certain property types, like gas stations and former industrial sites, carry a higher likelihood of triggering a follow-up Phase II investigation.",
      ]},
    ],
  },
  {
    slug: "sba-appraisals",
    title: "How SBA Appraisals Work",
    ledgerCode: "RES-05",
    category: "Real Estate",
    readTime: "5 min",
    excerpt: "What appraisers look at for owner-occupied commercial real estate, and how appraised value affects your loan-to-value.",
    body: [
      { heading: "Appraisal Basics", paragraphs: [
        "SBA lenders order independent third-party appraisals to establish fair market value, which directly affects the maximum loan-to-value the lender can offer.",
        "Appraisals typically consider comparable sales, income approach (for income-producing components), and replacement cost, weighted by property type.",
      ]},
    ],
  },
  {
    slug: "sba-franchise-directory",
    title: "Using the SBA Franchise Directory",
    ledgerCode: "RES-06",
    category: "Franchising",
    readTime: "4 min",
    excerpt: "How franchise brands get listed, what it means for your eligibility, and what to do if your brand isn't yet on the list.",
    body: [
      { heading: "Why the Directory Matters", paragraphs: [
        "The SBA Franchise Directory confirms that a franchisor's agreement has been reviewed and meets SBA affiliation requirements, which streamlines lender underwriting.",
        "If your target brand isn't listed, your lender or franchisor can typically submit the agreement for review, though this may add time to your timeline.",
      ]},
    ],
  },
  {
    slug: "sba-sop-explained",
    title: "The SBA SOP Explained",
    ledgerCode: "RES-07",
    category: "Reference",
    readTime: "7 min",
    excerpt: "A borrower-friendly walkthrough of the Standard Operating Procedures that govern how lenders underwrite SBA loans.",
    body: [
      { heading: "What the SOP Governs", paragraphs: [
        "The SBA's Standard Operating Procedures set the rules lenders must follow for eligibility, underwriting, closing, and servicing of SBA-guaranteed loans.",
        "Because the SOP is updated periodically, working with a lender who stays current on the latest version helps avoid delays from outdated requirements.",
      ]},
    ],
  },
  {
    slug: "sba-personal-guarantee",
    title: "SBA Personal Guarantee Requirements",
    ledgerCode: "RES-08",
    category: "Reference",
    readTime: "4 min",
    excerpt: "Who has to personally guarantee an SBA loan, and what that commitment actually means.",
    body: [
      { heading: "Who Must Guarantee", paragraphs: [
        "Generally, any individual or entity owning 20% or more of the borrowing business must provide a personal guarantee on the loan.",
        "A personal guarantee means the guarantor is personally liable for repayment if the business is unable to repay the loan from its own assets and cash flow.",
      ]},
    ],
  },
  {
    slug: "sba-equity-injection",
    title: "SBA Equity Injection Requirements",
    ledgerCode: "RES-09",
    category: "Reference",
    readTime: "5 min",
    excerpt: "How much cash you need to bring to the table, what counts as qualifying equity, and how seller notes can help.",
    body: [
      { heading: "Typical Equity Ranges", paragraphs: [
        "Equity injection requirements typically range from 0% for certain real estate-heavy healthcare transactions to 25% for higher-risk industries like hospitality and startups.",
        "Qualifying seller notes on standby can sometimes count toward a portion of the required equity injection, subject to lender and SBA rules.",
      ]},
    ],
  },
  {
    slug: "sba-working-capital",
    title: "Using SBA Loans for Working Capital",
    ledgerCode: "RES-10",
    category: "Reference",
    readTime: "5 min",
    excerpt: "How business owners use SBA 7(a) proceeds to smooth seasonal cash flow, fund payroll, and stock inventory.",
    body: [
      { heading: "Eligible Working Capital Uses", paragraphs: [
        "SBA 7(a) loans can fund general working capital needs including payroll, inventory, accounts payable, and operating expenses during growth or seasonal fluctuations.",
        "Lenders will typically evaluate historical cash flow cycles to size an appropriate working capital tranche within a larger loan request.",
      ]},
    ],
  },
];

export const resourceCategories = Array.from(new Set(resources.map((r) => r.category)));

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
