// app/features/credits/lib/guestCredits.ts
// Server-side credit operations scoped to guest session IDs.
// Full implementation (KV schema, atomic Lua deduction, idempotency guards,
// Stripe session tracking) is not included in the public repo.

export async function getGuestCredits(guestId: string): Promise<number> {
  // KV-backed credit balance lookup
  throw new Error("Not included in public repo");
}

export async function incrementGuestCredits(guestId: string, n: number): Promise<void> {
  // KV increment — used by Stripe webhook after successful payment
  throw new Error("Not included in public repo");
}

export async function deductGuestCredit(guestId: string): Promise<boolean> {
  // Atomic Lua script: read-check-decrement in a single round trip
  // Returns false if balance is already 0 (prevents over-spend)
  throw new Error("Not included in public repo");
}

export async function refundGuestCredit(guestId: string): Promise<void> {
  // Inverse of deductGuestCredit — called on server-side generation timeout
  throw new Error("Not included in public repo");
}
