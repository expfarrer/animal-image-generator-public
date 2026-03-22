// app/api/analytics/ingest/route.ts
// Public POST endpoint — called fire-and-forget from the client.
// Validates event name against an allowlist, reads guest ID from the
// httpOnly session cookie server-side, sanitizes all fields per-event,
// and writes to the analytics store.
//
// Always returns 200 — analytics must never surface as a user-facing failure.
// Full schema and implementation not included in the public repo.

export async function POST(req: Request) {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
