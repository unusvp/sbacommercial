import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Eyebrow } from "@/components/site/eyebrow";
import { ContactForm } from "@/components/site/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Speak with an SBA loan specialist or send us a message about your financing needs.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">Get in Touch</h1>
        <p className="mt-4 max-w-xl text-slate">
          Have a question before you apply? Reach out directly and a loan specialist
          will get back to you within one business day.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <StaggerGroup className="space-y-6">
          <StaggerItem><ContactCard icon={Phone} title="Call Us" value="(800) 555-1234" href="tel:18005551234" /></StaggerItem>
          <StaggerItem><ContactCard icon={Mail} title="Email Us" value="scenarios@sbacommercialloans.com" href="mailto:scenarios@sbacommercialloans.com" /></StaggerItem>
          <StaggerItem><ContactCard icon={MapPin} title="Coverage" value="Licensed to lend nationwide" /></StaggerItem>
        </StaggerGroup>
        <Reveal direction="right" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, title, value, href }: { icon: React.ComponentType<{ className?: string }>; title: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-start gap-4 rounded-md border border-rule bg-card p-5">
      <Icon className="mt-0.5 h-5 w-5 text-brass" />
      <div>
        <p className="font-display font-semibold text-ink">{title}</p>
        <p className="mt-1 text-sm text-slate">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}
