import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p
      className={cn(
        "font-mono-num text-xs uppercase tracking-[0.25em]",
        dark ? "text-brass" : "text-brass-2",
        className
      )}
    >
      {children}
    </p>
  );
}
