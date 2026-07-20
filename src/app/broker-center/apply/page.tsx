import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/eyebrow";
import { BrokerForm } from "@/components/site/broker-form";

export const metadata: Metadata = {
  title: "Become a Broker Partner",
  description: "Apply to join our nationwide referral network of SBA lending partners.",
};

export default function BrokerApplyPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <Eyebrow>Broker Center</Eyebrow>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">Become a Broker Partner</h1>
      <p className="mt-4 text-slate">
        Complete the form below to join our referral network. We&apos;ll follow up
        with onboarding details and account access.
      </p>
      <div className="mt-8">
        <BrokerForm />
      </div>
    </section>
  );
}
