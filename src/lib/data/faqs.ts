export type FaqTopic = {
  slug: string;
  name: string;
  ledgerCode: string;
  items: { q: string; a: string }[];
};

export const faqTopics: FaqTopic[] = [
  {
    slug: "sba-loans",
    name: "SBA Loans",
    ledgerCode: "FAQ-01",
    items: [
      { q: "What is an SBA loan?", a: "An SBA loan is a commercial loan partially guaranteed by the U.S. Small Business Administration, originated by a participating lender. The guarantee reduces lender risk, which allows lenders to offer longer terms, lower down payments, and more flexible underwriting than many conventional commercial loans." },
      { q: "Who is eligible for an SBA loan?", a: "Eligibility generally requires operating as a qualifying for-profit small business in the U.S. or its territories, meeting SBA size standards, demonstrating the ability to repay from cash flow, and having reasonable owner equity invested in the business." },
      { q: "How much can I borrow with an SBA loan?", a: "SBA 7(a) loans can go up to $5 million. SBA 504 loans can exceed that amount when combined with the bank's first-lien portion, with total project financing available from $150,000 to $200 million or more depending on lender and structure." },
      { q: "How long does an SBA loan take to close?", a: "Timelines vary by transaction complexity, but most SBA loans close in 45 to 120 days from a complete application, with business acquisitions and real estate purchases often on the longer end." },
      { q: "What credit score do I need for an SBA loan?", a: "Most lenders look for a personal credit score in the high 600s or above, though strong cash flow and collateral can sometimes offset a lower score. Each lender sets its own credit policy within SBA guidelines." },
    ],
  },
  {
    slug: "sba-7a",
    name: "SBA 7(a)",
    ledgerCode: "FAQ-02",
    items: [
      { q: "What can an SBA 7(a) loan be used for?", a: "SBA 7(a) loans can fund business acquisitions, partner buyouts, commercial real estate, equipment, working capital, debt refinancing, and business expansion." },
      { q: "What is the maximum SBA 7(a) loan amount?", a: "The current maximum SBA 7(a) loan amount is $5 million, with the SBA guaranteeing up to 85% on loans up to $150,000 and up to 75% on larger loans." },
      { q: "What down payment is required for SBA 7(a)?", a: "Down payments typically range from 0% to 20% depending on the transaction type, with acquisitions and startups generally requiring more equity than real estate purchases with an operating business." },
      { q: "How are SBA 7(a) interest rates set?", a: "Rates are typically variable, tied to the Prime Rate plus a lender spread within SBA-permitted maximums, though fixed-rate options are available from some lenders." },
    ],
  },
  {
    slug: "sba-504",
    name: "SBA 504",
    ledgerCode: "FAQ-03",
    items: [
      { q: "What is an SBA 504 loan used for?", a: "SBA 504 loans finance owner-occupied commercial real estate and major fixed-asset equipment purchases, typically for businesses that will occupy at least 51% of the property." },
      { q: "How is an SBA 504 loan structured?", a: "A typical structure includes roughly 50% from a bank first-lien loan, 30-40% from a Certified Development Company (CDC) second-lien loan backed by an SBA-guaranteed debenture, and 10-20% borrower equity." },
      { q: "What are SBA 504 interest rates like?", a: "The CDC/SBA debenture portion is fixed for the life of the loan (typically 10, 20, or 25 years), while the bank's first-lien portion may be fixed or variable depending on the lender." },
    ],
  },
  {
    slug: "restaurant-loans",
    name: "Restaurant Loans",
    ledgerCode: "FAQ-04",
    items: [
      { q: "Can I get an SBA loan to buy a restaurant?", a: "Yes. SBA 7(a) loans are commonly used to finance restaurant acquisitions, including the business, equipment, leasehold improvements, and in some cases the real estate." },
      { q: "Do I need restaurant experience to qualify?", a: "Most lenders prefer some industry or management experience, though it is evaluated case-by-case alongside your overall financial profile and the business's historical performance." },
      { q: "Are franchise restaurants eligible for SBA financing?", a: "Yes, provided the franchise brand and franchise agreement appear on the SBA Franchise Directory or otherwise meet SBA affiliation guidelines." },
    ],
  },
  {
    slug: "hotel-loans",
    name: "Hotel Loans",
    ledgerCode: "FAQ-05",
    items: [
      { q: "Can SBA loans finance hotel acquisitions?", a: "Yes, SBA 7(a) and 504 loans are widely used to finance limited-service and select-service hotel acquisitions, renovations, and PIP (Property Improvement Plan) work." },
      { q: "What is a PIP and how does it affect financing?", a: "A PIP is a franchise brand's required renovation scope after a hotel changes ownership or renews its flag. Lenders typically require PIP costs to be included in the total loan request and may hold reserves until work is complete." },
      { q: "How much equity is required for a hotel loan?", a: "Hotel transactions typically require 15-25% borrower equity given the specialized nature of hospitality underwriting." },
    ],
  },
  {
    slug: "franchise-loans",
    name: "Franchise Financing",
    ledgerCode: "FAQ-06",
    items: [
      { q: "Does the franchise need SBA approval?", a: "The franchise brand and franchise agreement must appear on or be added to the SBA Franchise Directory, confirming the franchisor relationship meets SBA affiliation rules." },
      { q: "Can I use SBA financing for a new franchise unit or only a resale?", a: "Both new territory buildouts and resales of existing franchise units can typically be financed with SBA loans, subject to lender underwriting." },
      { q: "What documents does the franchisor need to provide?", a: "Lenders typically request the Franchise Disclosure Document (FDD), the franchise agreement, and, where available, Item 19 financial performance representations." },
    ],
  },
  {
    slug: "startup-loans",
    name: "Startup Loans",
    ledgerCode: "FAQ-07",
    items: [
      { q: "Can I get an SBA loan for a startup business?", a: "Yes, though startups are underwritten more conservatively and typically require a stronger equity injection, relevant industry experience, and a detailed business plan and projections." },
      { q: "How much money down is needed for a startup SBA loan?", a: "Startup transactions often require 15-25% borrower equity, though this varies by lender, industry, and collateral available." },
      { q: "What documents are required for a startup SBA loan?", a: "Typical requirements include a business plan, 2-3 years of financial projections, personal financial statements, resumes reflecting relevant experience, and a lease or purchase agreement for any real estate involved." },
    ],
  },
];

export function getFaqTopic(slug: string) {
  return faqTopics.find((f) => f.slug === slug);
}
