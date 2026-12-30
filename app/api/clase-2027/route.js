const headers = { "Cache-Control": "no-store" };

function reply(status) {
  return Response.json({ registered: status === 200 }, { status, headers });
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return reply(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415);
  if (Number(request.headers.get("content-length")) > 2048) return reply(413);

  const body = await request.json().catch(() => null);
  if (typeof body?.name !== "string" || typeof body.phone !== "string") return reply(400);

  const name = body.name.trim().replace(/\s+/g, " ");
  const phone = body.phone.trim().replace(/[+ .()-]/g, "");
  if (body.website || name.length > 90 || !/^[\p{L}\p{M}][\p{L}\p{M} .’'–-]*$/u.test(name)) return reply(400);
  if (!/^\+?[\d .()-]+$/.test(body.phone.trim()) || !/^\d{8,15}$/.test(phone)) return reply(400);

  const webhook = process.env.WEBINAR_2027_SHEETS_WEBHOOK;
  if (!webhook) return reply(503);

  try {
    const result = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
      signal: AbortSignal.timeout(18000),
      redirect: "error",
    });
    if (!result.ok) return reply(502);
    const confirmation = await result.json();
    return reply(confirmation?.registered === true ? 200 : 502);
  } catch {
    return reply(503);
  }
}
