"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { loanScenarioSchema } from "@/lib/validations/schemas";

type LoanScenarioValues = z.input<typeof loanScenarioSchema>;
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const purposes = [
  { value: "business-acquisition", label: "Business Acquisition" },
  { value: "commercial-real-estate", label: "Commercial Real Estate" },
  { value: "partner-buyout", label: "Partner Buyout" },
  { value: "working-capital", label: "Working Capital" },
  { value: "equipment", label: "Equipment" },
  { value: "franchise-purchase", label: "Franchise Purchase" },
  { value: "business-expansion", label: "Business Expansion" },
  { value: "debt-refinance", label: "Debt Refinance" },
];

const timelines = [
  { value: "asap", label: "As soon as possible" },
  { value: "30-60-days", label: "30–60 days" },
  { value: "60-90-days", label: "60–90 days" },
  { value: "just-exploring", label: "Just exploring options" },
];

export function LoanScenarioForm({
  title = "Submit Your Loan Scenario",
  description = "Tell us about your financing need. A dedicated loan specialist will review it and follow up within one business day.",
  defaultIndustry,
  compact = false,
}: {
  title?: string;
  description?: string;
  defaultIndustry?: string;
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = React.useState(false);
  const form = useForm<LoanScenarioValues>({
    resolver: zodResolver(loanScenarioSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      businessName: "",
      loanPurpose: undefined,
      loanAmount: undefined,
      industry: defaultIndustry ?? "",
      timeline: undefined,
      message: "",
    },
  });

  async function onSubmit(values: LoanScenarioValues) {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Loan scenario submitted", {
      description: "A loan specialist will reach out within one business day.",
    });
    setSubmitted(true);
    form.reset();
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="border-ledger/40 bg-ledger/5">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 14 }}>
                <CheckCircle2 className="h-10 w-10 text-ledger" />
              </motion.div>
              <p className="font-display text-xl font-semibold text-ink">Scenario received</p>
              <p className="max-w-sm text-sm text-slate">
                Thank you — your loan scenario has been logged. A dedicated specialist will
                follow up by phone or email within one business day.
              </p>
              <Button variant="outline" className="mt-2" onClick={() => setSubmitted(false)}>
                Submit another scenario
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
      <Card>
      {!compact && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      )}
      <CardContent className={compact ? "pt-6" : ""}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField control={form.control} name="fullName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl><Input placeholder="Jordan Reyes" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="businessName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Business Name</FormLabel>
                  <FormControl><Input placeholder="Reyes Holdings LLC" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input type="email" placeholder="you@company.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl><Input type="tel" placeholder="(555) 555-5555" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField control={form.control} name="loanPurpose" render={({ field }) => (
                <FormItem>
                  <FormLabel>Loan Purpose</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a purpose" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {purposes.map((p) => (
                        <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="loanAmount" render={({ field }) => (
                <FormItem>
                  <FormLabel>Requested Loan Amount</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="750000"
                      {...field}
                      value={(field.value as number | string | undefined) ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField control={form.control} name="industry" render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <FormControl><Input placeholder="e.g. Restaurant, Medical Practice" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="timeline" render={({ field }) => (
                <FormItem>
                  <FormLabel>Timeline</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a timeline" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timelines.map((t) => (
                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="message" render={({ field }) => (
              <FormItem>
                <FormLabel>Additional Details <span className="font-normal text-slate">(optional)</span></FormLabel>
                <FormControl><Textarea placeholder="Anything else that would help us match you with the right lender…" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" variant="brass" size="lg" className="w-full sm:w-auto" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Submitting…" : "Submit Loan Scenario"}
            </Button>
          </form>
        </Form>
      </CardContent>
      </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
