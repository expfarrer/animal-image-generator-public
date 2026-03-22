// app/api/credits/route.ts
// Returns the current guest credit balance from KV.
// Guest ID is read server-side from the httpOnly session cookie.
// Full implementation not included in the public repo.

export async function GET(req: Request) {
  return Response.json({ credits: 0 });
}
