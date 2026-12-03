import { z } from "zod";

/**
 * Shared contract for the waitlist forms. The same schemas validate on the
 * client (instant feedback) and in the API route (source of truth), so the
 * backend can plug a database in without touching the UI.
 */

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export const BLOOD_GROUP_OPTIONS = [...BLOOD_GROUPS, "unknown"] as const;
export type BloodGroupOption = (typeof BLOOD_GROUP_OPTIONS)[number];

/** Accepts "98765 43210", "+91 98765-43210", "09876543210" → "9876543210". */
export function normalizeIndianPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const phone = z
  .string()
  .trim()
  .transform(normalizeIndianPhone)
  .pipe(z.string().regex(/^[6-9]\d{9}$/, { error: "Enter a valid 10-digit Indian mobile number" }));

const consent = z.literal(true, {
  error: "Please agree so we can store your details",
});

/** Bots fill hidden fields; humans don't. */
const honeypot = z.string().max(0).optional();

export const donorSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your full name" })
    .max(80, { error: "That name is a little long" }),
  phone,
  college: z
    .string()
    .trim()
    .min(2, { error: "Which college are you from?" })
    .max(120, { error: "Please shorten the college name" }),
  bloodGroup: z.enum(BLOOD_GROUP_OPTIONS, { error: "Pick your blood group, or “I don’t know”" }),
  consent,
  website: honeypot,
});
export type DonorInput = z.input<typeof donorSchema>;
export type DonorSignup = z.output<typeof donorSchema>;

export const hospitalSchema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your name" }).max(80),
  organisation: z
    .string()
    .trim()
    .min(2, { error: "Hospital or blood bank name" })
    .max(140),
  role: z.string().trim().min(2, { error: "Your role, e.g. Blood Bank Officer" }).max(80),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Enter a valid work email" })),
  phone,
  consent,
  website: honeypot,
});
export type HospitalInput = z.input<typeof hospitalSchema>;
export type HospitalLead = z.output<typeof hospitalSchema>;

export type ApiResult =
  | { ok: true; status: "created" | "exists" }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** Flatten zod issues into { field: firstMessage }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
