// app/lib/guestSession.ts
// Reads / writes the httpOnly guest session cookie.
// The guest ID is a UUID generated on first visit and stored server-side in KV.
// Full implementation not included in the public repo.

export function readGuestId(req: Request): string | null {
  return null;
}
