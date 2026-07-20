import { z } from "zod";

export const loanScenarioSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid phone number."),
  businessName: z.string().min(2, "Enter your business name."),
  loanPurpose: z.enum([
    "business-acquisition",
    "commercial-real-estate",
    "partner-buyout",
    "working-capital",
    "equipment",
    "franchise-purchase",
    "business-expansion",
    "debt-refinance",
  ], { message: "Select a loan purpose." }),
  loanAmount: z.coerce.number({ message: "Enter a loan amount." }).min(150000, "Minimum loan amount is $150,000.").max(200000000, "For amounts over $200M, please contact us directly."),
  industry: z.string().min(2, "Tell us your industry."),
  timeline: z.enum(["asap", "30-60-days", "60-90-days", "just-exploring"], { message: "Select a timeline." }),
  message: z.string().max(1000).optional(),
});
export type LoanScenarioValues = z.infer<typeof loanScenarioSchema>;

export const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().optional(),
  subject: z.string().min(2, "Enter a subject."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const brokerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid phone number."),
  companyName: z.string().min(2, "Enter your company name."),
  professionType: z.enum([
    "mortgage-broker",
    "commercial-loan-broker",
    "cpa",
    "attorney",
    "business-broker",
    "financial-professional",
    "other",
  ], { message: "Select your profession." }),
  licenseNumber: z.string().optional(),
  yearsExperience: z.coerce.number().min(0).max(60).optional(),
  message: z.string().max(1000).optional(),
});
export type BrokerValues = z.infer<typeof brokerSchema>;

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: z.string().min(2, "Enter your full name."),
    email: z.string().email("Enter a valid email address."),
    role: z.enum(["borrower", "broker"], { message: "Select an account type." }),
    company: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(6, "Confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
export type SignupValues = z.infer<typeof signupSchema>;

export const brokerScenarioSchema = z.object({
  clientBusinessName: z.string().min(2, "Enter the client's business name."),
  loanAmount: z.coerce.number().min(150000, "Minimum loan amount is $150,000."),
  loanPurpose: z.string().min(2, "Enter the loan purpose."),
  industry: z.string().min(2, "Enter the industry."),
  notes: z.string().max(1000).optional(),
});
export type BrokerScenarioValues = z.infer<typeof brokerScenarioSchema>;
