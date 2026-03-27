import { z } from "zod";

export const onboardingSchema = z.object({
  companyName: z
    .string()
    .min(1, "Company name is required")
    .max(200),
  niche: z
    .string()
    .min(1, "Niche is required")
    .max(200),
  personName: z
    .string()
    .min(1, "Contact name is required")
    .max(100),
  offer: z
    .string()
    .min(10, "Please describe your offer in at least 10 characters")
    .max(2000),
  coldEmailScript: z.object({
    subjectLine: z
      .string()
      .min(1, "Subject line is required")
      .max(200),
    body: z
      .string()
      .min(10, "Email body is required")
      .max(5000),
    followUps: z.array(
      z.object({
        subjectLine: z.string().max(200),
        body: z.string().min(1).max(5000),
        delayDays: z.number().min(1).max(30).default(3),
      })
    ).default([]),
  }),
  linkedinScript: z.object({
    connectionRequest: z
      .string()
      .max(300, "Connection request must be under 300 characters")
      .default(""),
    followUpMessages: z.array(
      z.object({
        message: z.string().max(2000),
        delayDays: z.number().min(1).max(30).default(3),
      })
    ).default([]),
  }).default({ connectionRequest: "", followUpMessages: [] }),
  variablesNeeded: z
    .array(z.string())
    .min(1, "Select at least one variable"),
  sendVolumeNeeded: z
    .number()
    .min(10, "Minimum 10 emails per day")
    .max(10000, "Maximum 10,000 emails per day"),
});

export type OnboardingFormData = z.input<typeof onboardingSchema>;

export const COMMON_VARIABLES = [
  "{{first_name}}",
  "{{last_name}}",
  "{{company_name}}",
  "{{job_title}}",
  "{{industry}}",
  "{{city}}",
  "{{custom_line}}",
] as const;

export const NICHE_OPTIONS = [
  "SaaS",
  "Agency",
  "Consulting",
  "E-commerce",
  "Real Estate",
  "Financial Services",
  "Healthcare",
  "Education",
  "Legal",
  "Marketing",
  "Recruiting",
  "Insurance",
  "Other",
] as const;
