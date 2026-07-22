import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CtaBand({
  title = "Ready to Explore Your Financing Options?",
  description = "Whether you're purchasing a business, buying commercial real estate, refinancing existing debt, or expanding your operations, our team is here to help.",
  primaryLabel = "Get Pre-Qualified",
  primaryHref = "/apply",
  secondaryLabel = "Speak with a Specialist",
  secondaryHref = "/contact",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-ink">
      <Reveal className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="font-mono-num text-xs uppercase tracking-[0.25em] text-brass">Start Today</p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-parchment sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-parchment/75">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="brass" size="lg" asChild>
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          <Button variant="outlineLight" size="lg" asChild>
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
