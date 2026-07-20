"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { signupSchema } from "@/lib/validations/schemas";
import { useAuth } from "@/lib/auth/mock-auth";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type SignupValues = z.input<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [error, setError] = React.useState<string | null>(null);
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", role: "borrower", company: "", password: "", confirmPassword: "" },
  });

  async function onSubmit(values: SignupValues) {
    setError(null);
    const result = await signup({
      name: values.name,
      email: values.email,
      password: values.password,
      role: values.role,
      company: values.company,
    });
    if (!result.ok) {
      setError(result.error ?? "Something went wrong.");
      return;
    }
    toast.success("Account created");
    router.push("/dashboard");
  }

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Account</CardTitle>
          <CardDescription>Track loan scenarios and manage your applications in one place.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="company" render={({ field }) => (
                <FormItem><FormLabel>Company <span className="font-normal text-slate">(optional)</span></FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="role" render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Type</FormLabel>
                  <RadioGroup value={field.value} onValueChange={field.onChange} className="grid grid-cols-2 gap-3">
                    <Label className="flex cursor-pointer items-center gap-2 rounded-sm border border-rule p-3 text-sm has-[[data-state=checked]]:border-brass">
                      <RadioGroupItem value="borrower" /> Borrower
                    </Label>
                    <Label className="flex cursor-pointer items-center gap-2 rounded-sm border border-rule p-3 text-sm has-[[data-state=checked]]:border-brass">
                      <RadioGroupItem value="broker" /> Broker Partner
                    </Label>
                  </RadioGroup>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              {error && <p className="text-sm font-medium text-destructive">{error}</p>}
              <Button type="submit" variant="brass" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Creating account…" : "Create Account"}
              </Button>
            </form>
          </Form>
          <p className="mt-6 text-center text-sm text-slate">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-brass-2 underline underline-offset-2">Log in</Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
