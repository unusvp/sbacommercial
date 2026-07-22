import { stats } from "@/lib/data/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

export function LedgerStrip() {
  return (
    <div className="border-y border-rule bg-parchment-2">
      <StaggerGroup className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-rule sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="px-6 py-8 text-center">
            <p className="font-mono-num text-2xl font-semibold text-ink sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-slate">{s.label}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
