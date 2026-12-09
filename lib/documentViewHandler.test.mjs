/**
 * The view route, in order: filters, the stored view, the hourly email, and
 * always a 204. Run with `npm test`. Nothing here reaches Supabase or Resend:
 * both are stand-ins that record what they were asked to do.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { handleViewBeacon } from "./documentViewHandler.ts";

const CHROME_MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const NOW = Date.UTC(2026, 11, 9, 14, 5);

function beacon(body, headers = {}) {
  return new Request("https://www.thezenithdigital.com/api/proposal-view", {
    method: "POST",
    headers: { "user-agent": CHROME_MAC, "sec-fetch-site": "same-origin", "x-vercel-ip-country": "GB", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

/** Stand-ins for the outside world, recording every call. */
function world({ store = async () => true, send = async () => {}, canEmail = true } = {}) {
  const calls = { stored: [], sent: [], logged: [] };
  const deps = {
    findDocument: (b) =>
      b.slug === "pulse" || b.slug === "lifetime-learning-center"
        ? { client: "Client", url: `https://www.thezenithdigital.com/${b.kind}/${b.slug}` }
        : null,
    storeView: async (row) => {
      calls.stored.push(row);
      return store(row);
    },
    canEmail,
    sendEmail: async (email, key) => {
      calls.sent.push({ subject: email.subject, key });
      return send(email, key);
    },
    lastSent: new Map(),
    now: () => NOW,
    log: (message) => calls.logged.push(message),
  };
  return { deps, calls };
}

test("a view is stored with no IP or user agent, emailed, and answered 204", async () => {
  const { deps, calls } = world();
  const res = await handleViewBeacon(beacon({ slug: "pulse", kind: "proposal", touch: false }), deps);
  assert.equal(res.status, 204);
  assert.deepEqual(calls.stored, [{ kind: "proposal", slug: "pulse", country_code: "GB", device: "Desktop" }]);
  assert.equal(calls.sent.length, 1);
  assert.match(calls.sent[0].subject, /^Proposal opened: /);
});

test("an insert the database refuses: logged by the store, and the route still emails and answers 204", async () => {
  const { deps, calls } = world({ store: async () => false });
  const res = await handleViewBeacon(beacon({ slug: "pulse", kind: "proposal" }), deps);
  assert.equal(res.status, 204);
  assert.equal(calls.stored.length, 1);
  assert.equal(calls.sent.length, 1, "the email still goes");
});

test("an insert that throws anyway: caught, logged, still emailed, still 204", async () => {
  const { deps, calls } = world({
    store: async () => {
      throw new TypeError("fetch failed");
    },
  });
  const res = await handleViewBeacon(beacon({ slug: "lifetime-learning-center", kind: "audit" }), deps);
  assert.equal(res.status, 204);
  assert.deepEqual(calls.logged, ["document-view: store failed"]);
  assert.equal(calls.sent.length, 1, "the email still goes");
  assert.match(calls.sent[0].subject, /^Audit opened: /);
});

test("a failed email: logged, the view is still stored, still 204", async () => {
  const { deps, calls } = world({
    send: async () => {
      throw new Error("resend down");
    },
  });
  const res = await handleViewBeacon(beacon({ slug: "pulse" }), deps);
  assert.equal(res.status, 204);
  assert.equal(calls.stored.length, 1);
  assert.deepEqual(calls.logged, ["proposal-view: send failed"]);
});

test("every view is stored, but one email per document per hour", async () => {
  const { deps, calls } = world();
  await handleViewBeacon(beacon({ slug: "pulse" }), deps);
  await handleViewBeacon(beacon({ slug: "pulse" }), deps);
  assert.equal(calls.stored.length, 2);
  assert.equal(calls.sent.length, 1);
});

test("without email configured, views are still stored", async () => {
  const { deps, calls } = world({ canEmail: false });
  const res = await handleViewBeacon(beacon({ slug: "pulse" }), deps);
  assert.equal(res.status, 204);
  assert.equal(calls.stored.length, 1);
  assert.equal(calls.sent.length, 0);
});

test("the filters stop everything before a store or an email, and still answer 204", async () => {
  const cases = [
    beacon({ slug: "pulse" }, { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" }),
    beacon({ slug: "pulse" }, { "sec-fetch-site": "cross-site" }),
    beacon({ slug: "no-such-proposal" }),
    beacon({ slug: "pulse", kind: "invoice" }),
    beacon(JSON.stringify({ slug: "x".repeat(600) })),
    beacon("not json"),
  ];
  for (const req of cases) {
    const { deps, calls } = world();
    const res = await handleViewBeacon(req, deps);
    assert.equal(res.status, 204);
    assert.equal(calls.stored.length + calls.sent.length, 0);
  }
});
