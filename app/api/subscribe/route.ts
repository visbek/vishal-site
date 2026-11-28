import { newsletter } from "@/content/site";
import { siteUrl } from "@/lib/seo";

// Adds an email to the Beehiiv newsletter.
// Needs BEEHIIV_API_KEY and BEEHIIV_PUBLICATION_ID (see .env.example).
// Docs: https://developers.beehiiv.com/api-reference/subscriptions/create

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function reply(status: number, ok: boolean, message: string) {
  return Response.json({ ok, message }, { status });
}

export async function POST(request: Request) {
  let email = "";
  try {
    const body: unknown = await request.json();
    if (body && typeof body === "object" && "email" in body && typeof body.email === "string") {
      email = body.email.trim().toLowerCase();
    }
  } catch {
    return reply(400, false, newsletter.invalid);
  }

  if (!email || email.length > 254 || !EMAIL.test(email)) {
    return reply(400, false, newsletter.invalid);
  }

  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
  if (!apiKey || !publicationId) {
    console.error("Newsletter: BEEHIIV_API_KEY or BEEHIIV_PUBLICATION_ID is not set.");
    return reply(503, false, newsletter.notReady);
  }

  try {
    const res = await fetch(
      `https://api.beehiiv.com/v2/publications/${encodeURIComponent(publicationId)}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          reactivate_existing: false,
          send_welcome_email: true,
          utm_source: "vishalboring.com",
          utm_medium: "website",
          referring_site: siteUrl,
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (res.ok) return reply(200, true, newsletter.success);
    if (res.status === 429) return reply(429, false, newsletter.busy);

    console.error(`Newsletter: Beehiiv returned ${res.status}`, await res.text().catch(() => ""));
    return reply(502, false, newsletter.error);
  } catch (err) {
    console.error("Newsletter: could not reach Beehiiv", err);
    return reply(502, false, newsletter.error);
  }
}
