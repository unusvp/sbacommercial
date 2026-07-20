export type PropertyType = {
  slug: string;
  name: string;
  ledgerCode: string;
  summary: string;
  bestProgram: "SBA 7(a)" | "SBA 504" | "SBA 7(a) or 504";
  typicalLoanRange: [number, number];
  considerations: string[];
};

export const propertyTypes: PropertyType[] = [
  {
    slug: "office-buildings",
    name: "Office Buildings",
    ledgerCode: "CRE-201",
    summary: "Owner-occupied office financing for professional service firms, medical office buildings, and corporate headquarters.",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 12000000],
    considerations: ["Minimum 51% owner-occupancy requirement", "Tenant-improvement allowances for leased suites", "Appraisal and environmental Phase I"],
  },
  {
    slug: "retail-centers",
    name: "Retail Centers",
    ledgerCode: "CRE-202",
    summary: "Financing for owner-occupied retail strip centers and single-tenant retail buildings.",
    bestProgram: "SBA 7(a) or 504",
    typicalLoanRange: [400000, 8000000],
    considerations: ["Owner-occupancy vs. investment property rules", "Co-tenancy and anchor lease review", "Parking ratio and zoning compliance"],
  },
  {
    slug: "shopping-centers",
    name: "Shopping Centers",
    ledgerCode: "CRE-203",
    summary: "Larger-format owner-occupied shopping center acquisitions where the borrower's business occupies the required majority share.",
    bestProgram: "SBA 504",
    typicalLoanRange: [1500000, 20000000],
    considerations: ["Occupancy threshold across multiple tenant spaces", "Common area maintenance structuring", "Larger appraisal and environmental scope"],
  },
  {
    slug: "industrial-buildings",
    name: "Industrial Buildings",
    ledgerCode: "CRE-204",
    summary: "Financing for owner-occupied warehouses, light industrial, and flex-space facilities.",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 15000000],
    considerations: ["Ceiling height and dock door specifications", "Environmental review for prior industrial use", "Machinery & equipment financing add-ons"],
  },
  {
    slug: "warehouses",
    name: "Warehouses",
    ledgerCode: "CRE-205",
    summary: "Acquisition and construction financing for distribution and storage warehouse facilities.",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 12000000],
    considerations: ["Racking and material handling equipment", "Fire suppression code compliance", "Truck court and loading access"],
  },
  {
    slug: "medical-buildings",
    name: "Medical Buildings",
    ledgerCode: "CRE-206",
    summary: "Owner-occupied medical office and outpatient facility financing for physician and healthcare groups.",
    bestProgram: "SBA 7(a) or 504",
    typicalLoanRange: [500000, 10000000],
    considerations: ["Specialized MEP (mechanical/electrical/plumbing) buildout", "Multi-physician ownership structuring", "ADA and healthcare code compliance"],
  },
  {
    slug: "mixed-use-properties",
    name: "Mixed-Use Properties",
    ledgerCode: "CRE-207",
    summary: "Financing for buildings combining owner-occupied commercial space with residential or additional commercial units.",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 9000000],
    considerations: ["Owner-occupancy calculated on commercial square footage only", "Residential income treatment in underwriting", "Zoning verification"],
  },
  {
    slug: "hotels",
    name: "Hotels",
    ledgerCode: "CRE-208",
    summary: "Real estate and business financing for limited and select-service hotel properties.",
    bestProgram: "SBA 7(a) or 504",
    typicalLoanRange: [2000000, 15000000],
    considerations: ["Franchise flag and PIP requirements", "STR/feasibility study", "FF&E reserve structuring"],
  },
  {
    slug: "motels",
    name: "Motels",
    ledgerCode: "CRE-209",
    summary: "Financing for independent and branded motel property acquisitions and renovations.",
    bestProgram: "SBA 7(a)",
    typicalLoanRange: [750000, 6000000],
    considerations: ["Independent vs. flagged property underwriting", "Renovation scope and reserve holdbacks", "Market feasibility"],
  },
  {
    slug: "multifamily",
    name: "Multifamily",
    ledgerCode: "CRE-210",
    summary: "Note: standard SBA programs require owner-occupancy and generally do not finance pure investment multifamily; mixed-use with commercial owner-occupancy may qualify.",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 10000000],
    considerations: ["Owner-occupancy requirement limits pure rental multifamily", "Mixed-use structuring often required", "Conventional or agency financing may be a better fit for pure multifamily"],
  },
  {
    slug: "self-storage",
    name: "Self-Storage",
    ledgerCode: "CRE-211",
    summary: "Financing for owner-operated self-storage facility acquisitions and ground-up construction.",
    bestProgram: "SBA 504",
    typicalLoanRange: [750000, 10000000],
    considerations: ["Owner-operator requirement (not passive investment)", "Occupancy and rate history review", "Security and access system specifications"],
  },
  {
    slug: "senior-housing",
    name: "Senior Housing",
    ledgerCode: "CRE-212",
    summary: "Financing for owner-operated assisted living and senior housing facilities.",
    bestProgram: "SBA 504",
    typicalLoanRange: [1000000, 12000000],
    considerations: ["State licensing requirements", "Staffing ratio underwriting", "Life-safety code compliance"],
  },
  {
    slug: "assisted-living",
    name: "Assisted Living Facilities",
    ledgerCode: "CRE-213",
    summary: "Acquisition and construction financing for licensed assisted living operators.",
    bestProgram: "SBA 504",
    typicalLoanRange: [1000000, 12000000],
    considerations: ["State licensure and survey history", "Census and payor mix", "ADA and life-safety compliance"],
  },
  {
    slug: "churches",
    name: "Churches",
    ledgerCode: "CRE-214",
    summary: "Financing for religious organization facility acquisitions and expansions (note: eligibility rules differ from standard for-profit SBA loans).",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 8000000],
    considerations: ["Nonprofit / religious organization eligibility review", "Alternative financing may apply outside standard SBA rules", "Congregation size and giving history"],
  },
  {
    slug: "schools",
    name: "Schools",
    ledgerCode: "CRE-215",
    summary: "Financing for owner-operated private schools, childcare centers, and vocational training facilities.",
    bestProgram: "SBA 504",
    typicalLoanRange: [500000, 9000000],
    considerations: ["State licensing and accreditation", "Enrollment and tuition revenue underwriting", "Playground and life-safety compliance"],
  },
  {
    slug: "funeral-homes",
    name: "Funeral Homes",
    ledgerCode: "CRE-216",
    summary: "Acquisition and real estate financing for funeral home and mortuary businesses.",
    bestProgram: "SBA 7(a) or 504",
    typicalLoanRange: [400000, 5000000],
    considerations: ["Specialized licensing requirements", "Pre-need contract liability review", "Chapel and preparation-room buildout"],
  },
];

export function getPropertyType(slug: string) {
  return propertyTypes.find((p) => p.slug === slug);
}
