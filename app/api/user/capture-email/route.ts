// app/api/user/capture-email/route.ts
// Captures and stores a user's email for follow-up.
// Deduplicates by email, links to guest session.
// Full implementation not included in the public repo.

export async function POST(req: Request) {
  return Response.json({ ok: true });
}
