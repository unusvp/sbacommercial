import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/eyebrow";
import { LoanScenarioForm } from "@/components/site/loan-scenario-form";
import { ShieldCheck, Clock, Users } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export const metadata: Metadata = {
  title: "Apply Online",
  description: "Submit your loan scenario in minutes and get matched with the right SBA lender for your transaction.",
};

const trust = [
  { icon: Clock, text: "Response within one business day" },
  { icon: ShieldCheck, text: "No obligation, free scenario review" },
  { icon: Users, text: "Matched with lenders from our nationwide network" },
];

export default function ApplyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <Eyebrow>Apply Online</Eyebrow>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
          Get Pre-Qualified
        </h1>
        <p className="mt-4 max-w-xl text-slate">
          Complete the form below with your loan scenario. There&apos;s no cost and
          no obligation — a dedicated commercial loan specialist will review your
          details and follow up directly.
        </p>
      </Reveal>
      <StaggerGroup className="mt-6 flex flex-wrap gap-6">
        {trust.map(({ icon: Icon, text }) => (
          <StaggerItem key={text}>
            <div className="flex items-center gap-2 text-sm text-slate">
              <Icon className="h-4 w-4 text-brass" /> {text}
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
      <Reveal delay={0.15} className="mt-10">
        <LoanScenarioForm compact />
      </Reveal>
    </section>
  );
}
