// app/api/checkout/route.ts
// Creates a Stripe Checkout session for credit purchases.
// Full implementation not included in the public repo.

export async function POST(req: Request) {
  return Response.json({ error: "Not included in public repo" }, { status: 501 });
}
