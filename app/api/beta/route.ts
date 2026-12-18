// Beta signups from the consumer concept pages (/fitroll, /focus-cafe, /couple-space).
// Each signup is forwarded as JSON to BETA_SIGNUP_WEBHOOK_URL. Until that is set the endpoint
// answers 503, so the page never tells someone they are on a list that does not exist.

const PRODUCTS = ["fitroll", "focus-cafe", "couple-space"] as const;

type Product = (typeof PRODUCTS)[number];

type Signup = {
  product: Product;
  email: string;
  answer: string;
  source: string;
  createdAt: string;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") return fail("invalid", 400);
    input = parsed as Record<string, unknown>;
  } catch {
    return fail("invalid", 400);
  }

  // Hidden field: people leave it empty, bots fill it in.
  if (text(input.website, 200)) return Response.json({ ok: true });

  const product = PRODUCTS.find((p) => p === input.product);
  const email = text(input.email, 254).toLowerCase();
  if (!product) return fail("product", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("email", 400);

  const webhook = process.env.BETA_SIGNUP_WEBHOOK_URL;
  if (!webhook) return fail("closed", 503);

  const signup: Signup = {
    product,
    email,
    answer: text(input.answer, 120),
    source: text(input.source, 120) || "direct",
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(signup),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return fail("storage", 502);
  } catch {
    return fail("storage", 502);
  }
  return Response.json({ ok: true });
}
