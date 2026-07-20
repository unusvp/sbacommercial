import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono-num text-sm uppercase tracking-widest text-brass-2">Error 404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-slate">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="brass" asChild><Link href="/">Back to Home</Link></Button>
        <Button variant="outline" asChild><Link href="/contact">Contact Us</Link></Button>
      </div>
    </section>
  );
}
