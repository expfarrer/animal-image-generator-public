// app/features/credits/middleware/requireCredits.ts
// Route middleware that enforces guest credit balance before generation.
// Deducts 1 credit atomically before the handler runs.
// Full implementation not included in the public repo.
//
// Flow:
//   1. Read guest ID from httpOnly session cookie
//   2. Check KV balance — return 402 if zero
//   3. Atomic deduct via Lua (prevents race conditions)
//   4. Write to credit ledger for audit trail
//   5. Call handler — refund on timeout (see generate-image/route.ts)

import type { NextResponse } from "next/server";

export async function requireCredits(
  req: Request,
  handler: () => Promise<Response>,
): Promise<Response> {
  // Implementation not included in public repo
  throw new Error("Not included in public repo");
}
