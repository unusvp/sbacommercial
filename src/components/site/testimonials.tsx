import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { testimonials as data } from "@/lib/data/site";
import { Quote } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { HoverLift } from "@/components/motion/hover-lift";

export function Testimonials({ items = data }: { items?: typeof data }) {
  return (
    <StaggerGroup className="grid gap-6 sm:grid-cols-2">
      {items.map((t, i) => (
        <StaggerItem key={i}>
          <HoverLift>
            <Card className="flex flex-col justify-between">
              <CardContent className="pt-6">
                <Quote className="h-6 w-6 text-brass" />
                <p className="mt-4 font-display text-lg leading-snug text-ink">&ldquo;{t.quote}&rdquo;</p>
              </CardContent>
              <CardContent className="border-t border-rule pt-4">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-semibold text-ink">{t.name}</p>
                    <p className="text-slate">{t.role}</p>
                  </div>
                  <p className="font-mono-num text-brass-2">{formatCurrency(t.amount, { compact: true })}</p>
                </div>
              </CardContent>
            </Card>
          </HoverLift>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
