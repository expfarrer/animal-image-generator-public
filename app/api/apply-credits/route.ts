// app/api/apply-credits/route.ts
// Verifies a completed Stripe session and applies purchased credits to the guest.
// Uses idempotency keys to prevent double-application.
// Full implementation not included in the public repo.

export async function POST(req: Request) {
  return Response.json({ error: "Not included in public repo" }, { status: 501 });
}
