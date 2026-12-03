import { donorSchema, fieldErrors, type ApiResult } from "@/lib/waitlist";
import { saveDonor } from "@/lib/store";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" } satisfies ApiResult, { status: 400 });
  }

  const parsed = donorSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Please check the highlighted fields", fieldErrors: fieldErrors(parsed.error) } satisfies ApiResult,
      { status: 422 },
    );
  }

  // Honeypot tripped: pretend success so bots learn nothing.
  if (parsed.data.website) {
    return Response.json({ ok: true, status: "created" } satisfies ApiResult);
  }

  try {
    const status = await saveDonor(parsed.data);
    return Response.json({ ok: true, status } satisfies ApiResult, { status: status === "created" ? 201 : 200 });
  } catch (err) {
    console.error("[waitlist] save failed", err);
    return Response.json(
      { ok: false, error: "Something went wrong on our side. Please try again." } satisfies ApiResult,
      { status: 500 },
    );
  }
}
