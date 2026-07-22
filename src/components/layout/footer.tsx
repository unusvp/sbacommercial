import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation } from "@/lib/data/site";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export function Footer() {
  return (
    <footer className="border-t border-rule-dark bg-ink text-parchment">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <StaggerGroup className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <StaggerItem className="col-span-2">
            <span className="font-display text-xl font-semibold">
              SBACommercialLoans<span className="text-brass">.com</span>
            </span>
            <p className="mt-3 max-w-sm text-sm text-parchment/70">
              A Correspondent Lender, Table Funded Lender, Private Investor, and Super
              Broker providing access to a nationwide network of SBA lenders, banks,
              and private capital sources.
            </p>
            <div className="mt-5 space-y-2 text-sm text-parchment/80">
              <a href="tel:18005551234" className="flex items-center gap-2 hover:text-brass">
                <Phone className="h-4 w-4" /> (800) 555-1234
              </a>
              <a href="mailto:scenarios@sbacommercialloans.com" className="flex items-center gap-2 hover:text-brass">
                <Mail className="h-4 w-4" /> scenarios@sbacommercialloans.com
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Licensed to lend nationwide
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <FooterCol title="Loan Programs" items={navigation.programs} />
          </StaggerItem>
          <StaggerItem>
            <FooterCol title="Business Loans" items={navigation.businessLoans} />
          </StaggerItem>
          <StaggerItem>
            <FooterCol title="Real Estate" items={navigation.realEstate} />
          </StaggerItem>
          <StaggerItem>
            <FooterCol title="Resources" items={navigation.resources} />
          </StaggerItem>
        </StaggerGroup>

        <Reveal className="ledger-row-dark mt-12 grid grid-cols-2 gap-6 py-8 text-sm md:grid-cols-4">
          {[
            ["Broker Center", "/broker-center"],
            ["Success Stories", "/success-stories"],
            ["About Us", "/about"],
            ["Contact", "/contact"],
          ].map(([name, href]) => (
            <Link key={href} href={href} className="text-parchment/80 hover:text-brass">
              {name}
            </Link>
          ))}
        </Reveal>

        <div className="mt-8 border-t border-parchment/15 pt-8 text-xs leading-relaxed text-parchment/55">
          <p>
            SBACommercialLoans.com is operated by Commercial Lending USA. Financing is
            subject to lender approval, SBA eligibility requirements, underwriting,
            credit review, and applicable program guidelines. Not all applicants or
            transactions will qualify. Loan terms, rates, and program availability may
            vary based on borrower qualifications and lender requirements. This website
            is a demonstration project; figures, testimonials, and case studies are
            illustrative and do not represent actual loan offers.
          </p>
          <p className="mt-4">
            © {new Date().getFullYear()} SBACommercialLoans.com. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { name: string; href: string }[] }) {
  return (
    <div>
      <p className="font-mono-num text-xs uppercase tracking-widest text-brass">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-parchment/75 hover:text-brass">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
