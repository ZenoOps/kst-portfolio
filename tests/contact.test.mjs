import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { onRequest } from "../functions/api/contact.js";

const script = readFileSync(new URL("../google-apps-script/Code.gs", import.meta.url), "utf8");
const origin = "https://kyawsoethet.pages.dev";
const env = {
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/example/exec",
  CONTACT_SECRET: randomUUID(),
  TURNSTILE_SECRET_KEY: randomUUID(),
};
const visitor = { name: "Visitor", email: "visitor@example.org", message: "Hello!\nမင်္ဂလာပါ", token: "test" };
const challenge = { success: true, action: "contact", hostname: "kyawsoethet.pages.dev" };

function submit(data = visitor, headers = {}, bindings = env) {
  const request = new Request(origin + "/api/contact", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
    body: typeof data === "string" ? data : JSON.stringify(data),
  });
  return onRequest({ request, env: bindings });
}

// Run the deployed script source with in-memory Google services. Never send real email.
function mailer({ quota = 1, secret = env.CONTACT_SECRET, fail = false } = {}) {
  const sent = [];
  const post = runInNewContext(script + "\ndoPost", {
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (key) => key === "CONTACT_SECRET" ? secret : null,
    }) },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput: (text) => ({ setMimeType: () => JSON.parse(text) }),
    },
    MailApp: {
      getRemainingDailyQuota: () => quota,
      sendEmail: (mail) => {
        if (fail) throw new Error("MailApp failed");
        sent.push(mail);
      },
    },
  });
  return { sent, deliver: (contents) => post({ postData: { contents } }) };
}

test("one verified submission sends one message to the fixed inbox, even across Google's redirect", async (t) => {
  const { deliver, sent } = mailer();
  const location = "https://script.googleusercontent.com/macros/echo";
  let result;
  const network = t.mock.method(globalThis, "fetch", async (url, init) => {
    if (String(url) === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      assert.equal(init.body.get("response"), visitor.token);
      assert.equal(init.body.get("secret"), env.TURNSTILE_SECRET_KEY);
      return Response.json(challenge);
    }
    if (String(url) === env.APPS_SCRIPT_URL) {
      assert.equal(init.redirect, "manual");
      assert.deepEqual(Object.keys(JSON.parse(init.body)).sort(), ["email", "message", "name", "secret"]);
      result = deliver(init.body);
      return Response.redirect(location, 302);
    }
    assert.equal(String(url), location);
    assert.equal(init.redirect, "manual");
    assert.equal(init.body, undefined);
    return Response.json(result);
  });

  const response = await submit({ ...visitor, to: "other@example.org", name: " Visitor " });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(network.mock.callCount(), 3);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "kyawsoe.thet27@gmail.com");
  assert.equal(sent[0].replyTo, visitor.email);
  assert.equal(sent[0].subject, "Portfolio inquiry from Visitor");
  assert.ok(sent[0].body.includes(visitor.message));
});

test("invalid requests fail before reaching either service", async (t) => {
  const network = t.mock.method(globalThis, "fetch", () => { throw new Error("unexpected fetch"); });
  const get = new Request(origin + "/api/contact");
  assert.equal((await onRequest({ request: get, env })).status, 405);
  assert.equal((await submit(visitor, { Origin: "https://other.example" })).status, 403);
  assert.equal((await submit(visitor, { "Content-Type": "text/plain" })).status, 415);
  assert.equal((await submit("not json")).status, 400);
  assert.equal((await submit({ ...visitor, extra: "x".repeat(33000) })).status, 400);
  for (const invalid of [
    { token: "" }, { name: " " }, { name: "Name\nBcc: other@example.org" },
    { email: "bad" }, { message: " " }, { message: "x".repeat(4001) },
  ]) {
    assert.equal((await submit({ ...visitor, ...invalid })).status, 400);
  }
  for (const key of Object.keys(env)) {
    assert.equal((await submit(visitor, {}, { ...env, [key]: "" })).status, 503);
  }
  assert.equal(network.mock.callCount(), 0);
});

test("rejected tokens or a different hostname or action cannot reach Google", async (t) => {
  for (const invalid of [{ success: false }, { hostname: "other.example" }, { action: "login" }]) {
    const verify = t.mock.method(globalThis, "fetch", async () => Response.json({ ...challenge, ...invalid }));
    assert.equal((await submit()).status, 403);
    assert.equal(verify.mock.callCount(), 1);
    verify.mock.restore();
  }
});

test("the script rejects unauthorized calls and invalid reply addresses", () => {
  const { deliver, sent } = mailer();
  for (const payload of [visitor, { ...visitor, secret: "wrong" },
    { ...visitor, secret: env.CONTACT_SECRET, email: "me@example.org\r\nBcc:test@example.org" }]) {
    assert.equal(deliver(JSON.stringify(payload)).ok, false);
  }
  assert.equal(sent.length, 0);
});

test("quota, Google errors and unexpected responses never report success", async (t) => {
  let upstream;
  t.mock.method(globalThis, "fetch", async (url, init) =>
    url === env.APPS_SCRIPT_URL ? upstream(init.body) : Response.json(challenge));
  for (const [options, status] of [[{ quota: 0 }, 429], [{ fail: true }, 502], [{ secret: "" }, 502]]) {
    const { deliver, sent } = mailer(options);
    upstream = (body) => Response.json(deliver(body));
    assert.equal((await submit()).status, status);
    assert.equal(sent.length, 0);
  }
  for (const result of [new Response("Login"), Response.redirect("https://accounts.google.com/"),
    Response.json({}), Response.json({ ok: true }, { status: 500 })]) {
    upstream = () => result;
    assert.equal((await submit()).status, 502);
  }
  upstream = () => { throw new Error("Timeout"); };
  assert.equal((await submit()).status, 502);
});
