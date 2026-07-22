"use client";
import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { brokerSchema } from "@/lib/validations/schemas";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type BrokerValues = z.input<typeof brokerSchema>;

const professions = [
  { value: "mortgage-broker", label: "Mortgage Broker" },
  { value: "commercial-loan-broker", label: "Commercial Loan Broker" },
  { value: "cpa", label: "CPA" },
  { value: "attorney", label: "Attorney" },
  { value: "business-broker", label: "Business Broker" },
  { value: "financial-professional", label: "Financial Professional" },
  { value: "other", label: "Other" },
];

export function BrokerForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const form = useForm<BrokerValues>({
    resolver: zodResolver(brokerSchema),
    defaultValues: {
      fullName: "", email: "", phone: "", companyName: "",
      professionType: undefined, licenseNumber: "", yearsExperience: undefined, message: "",
    },
  });

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Partner application submitted", { description: "Our broker relations team will reach out shortly." });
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
              <p className="font-display text-xl font-semibold text-ink">Application received</p>
              <p className="max-w-sm text-sm text-slate">
                Thank you for your interest in becoming a partner. Our broker relations
                team will follow up within one business day.
              </p>
              <Button variant="outline" className="mt-2" onClick={() => setSubmitted(false)}>
                Submit another application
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
            <CardHeader>
              <CardTitle>Become a Broker Partner</CardTitle>
              <CardDescription>Join our nationwide referral network of mortgage brokers, CPAs, attorneys, and business brokers.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="companyName" render={({ field }) => (
                      <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                      <FormItem><FormLabel>Phone</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField control={form.control} name="professionType" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Profession</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select your profession" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {professions.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="yearsExperience" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Years of Experience</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} value={(field.value as number | string | undefined) ?? ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="licenseNumber" render={({ field }) => (
                    <FormItem><FormLabel>License Number <span className="font-normal text-slate">(optional)</span></FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem><FormLabel>Tell Us About Your Referral Pipeline <span className="font-normal text-slate">(optional)</span></FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <Button type="submit" variant="ledger" size="lg" className="w-full sm:w-auto" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Submitting…" : "Submit Partner Application"}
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
