import "server-only";
import type { DonorSignup, HospitalLead } from "./waitlist";

/**
 * TEMPORARY in-memory store so the forms work end-to-end before the backend exists.
 * Data is lost on every restart and isn't shared between serverless instances.
 *
 * TODO(backend): replace both functions with real inserts, e.g.
 *   INSERT INTO waitlist_donors (name, phone, college, blood_group, blood_group_status, consent_at, source)
 *   VALUES (..., 'self_reported' | 'unknown', now(), 'website')
 *   ON CONFLICT (phone) DO NOTHING
 * and keep the return contract: "created" for a new row, "exists" for a duplicate phone.
 */

/**
 * Refuse to run in production unless explicitly allowed, so a deploy without a database
 * fails loudly (the API returns 500) instead of telling people "You're on the list"
 * and silently losing them. Set WAITLIST_ALLOW_MEMORY_STORE=1 only for local `next start`.
 */
function assertStoreConfigured() {
  if (process.env.NODE_ENV === "production" && process.env.WAITLIST_ALLOW_MEMORY_STORE !== "1") {
    throw new Error("Waitlist storage is not configured: connect a database in src/lib/store.ts");
  }
}

const donors = new Map<string, DonorSignup & { createdAt: string }>();
const hospitals = new Map<string, HospitalLead & { createdAt: string }>();

export async function saveDonor(input: DonorSignup): Promise<"created" | "exists"> {
  assertStoreConfigured();
  if (donors.has(input.phone)) return "exists";
  donors.set(input.phone, { ...input, createdAt: new Date().toISOString() });
  return "created";
}

export async function saveHospitalLead(input: HospitalLead): Promise<"created" | "exists"> {
  assertStoreConfigured();
  if (hospitals.has(input.email)) return "exists";
  hospitals.set(input.email, { ...input, createdAt: new Date().toISOString() });
  return "created";
}
