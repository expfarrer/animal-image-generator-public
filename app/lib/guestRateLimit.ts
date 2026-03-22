// app/lib/guestRateLimit.ts
// KV-backed per-guest rate limiter (5 requests / 60s sliding window).
// Runs before any OpenAI work in the generate-image route.
// Full implementation not included in the public repo.

export async function checkGuestRateLimit(guestId: string): Promise<{ allowed: boolean }> {
  return { allowed: true };
}
