import { z } from "zod";

const contact = z.object({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().max(254).email(),
  message: z.string().trim().min(1).max(4000),
  token: z.string().trim().min(1).max(2048),
});

// Some requests arrive without a Content-Length. Bound the bytes read in either case.
async function parseBody(request) {
  const maxBytes = 32 * 1024;
  if (Number(request.headers.get("Content-Length")) > maxBytes) return null;
  let size = 0;
  const chunks = [];
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > maxBytes) return null;
    chunks.push(chunk);
  }
  return new Blob(chunks).text().then(JSON.parse);
}

function reply(status, error) {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function verifyVisitor(token, secret, hostname) {
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Verification unavailable");
  const result = await response.json();
  return result.success === true && result.action === "contact" && result.hostname === hostname;
}

async function sendMessage(env, { name, email, message }) {
  const signal = AbortSignal.timeout(20000);
  let response = await fetch(env.APPS_SCRIPT_URL, {
    method: "POST",
    redirect: "manual",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.CONTACT_SECRET, name, email, message }),
    signal,
  });

  // Apps Script serves the JSON result from a one-time URL. Never replay the POST.
  if (response.status === 302 || response.status === 303) {
    const location = new URL(response.headers.get("Location"));
    if (location.origin !== "https://script.googleusercontent.com") {
      throw new Error("Unexpected Apps Script redirect");
    }
    response = await fetch(location.href, { redirect: "manual", signal });
  }
  if (!response.ok) throw new Error("Mailer unavailable");
  return response.json();
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") return reply(405, "method");
  const url = new URL(request.url);
  if (request.headers.get("Origin") !== url.origin) return reply(403, "origin");
  if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") {
    return reply(415, "content_type");
  }
  if (!env.TURNSTILE_SECRET_KEY || !env.CONTACT_SECRET || env.CONTACT_SECRET.length < 32 ||
      !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(env.APPS_SCRIPT_URL)) {
    return reply(503, "unavailable");
  }

  const parsed = contact.safeParse(await parseBody(request).catch(() => null));
  if (!parsed.success) return reply(400, "invalid");

  try {
    if (!await verifyVisitor(parsed.data.token, env.TURNSTILE_SECRET_KEY, url.hostname)) {
      return reply(403, "verification");
    }
    const result = await sendMessage(env, parsed.data);
    if (result?.error === "quota") return reply(429, "quota");
    if (result?.ok !== true) return reply(502, "delivery");
    return reply(200);
  } catch {
    return reply(502, "delivery");
  }
}
