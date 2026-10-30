"use strict";

const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const { createApp } = require("../server");

let server;
let baseUrl;
const sentEmails = [];

before(async () => {
  const app = createApp({
    environment: "development",
    sendEmail: async (email) => {
      sentEmails.push(email);
      return { data: { id: "test-message" }, error: null };
    },
  });
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("health endpoint returns JSON", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("valid contact request sends an email with visitor Reply-To", async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Asha",
      email: "asha@example.com",
      phone: "+91 98765 43210",
      city: "Bengaluru",
      product: "rebar",
      message: "A bridge project.",
    }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: "Your enquiry was sent successfully." });
  assert.equal(sentEmails.at(-1).from, "Everspan Website <website@send.everspan.in>");
  assert.equal(sentEmails.at(-1).to, "everspan.fgc@gmail.com");
  assert.equal(sentEmails.at(-1).replyTo, "asha@example.com");
  assert.equal(sentEmails.at(-1).subject, "New Website Enquiry – Everspan");
});

test("contact request works when the proxy strips the /api prefix", async () => {
  const response = await fetch(`${baseUrl}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Asha",
      email: "asha@example.com",
      phone: "12345",
      city: "Bengaluru",
    }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: "Your enquiry was sent successfully." });
});

test("contact HTML escapes visitor-provided content", async () => {
  await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "<script>alert(1)</script>",
      email: "asha@example.com",
      phone: "12345",
      city: "Bengaluru",
      message: "<img src=x onerror=alert(1)>",
    }),
  });

  const html = sentEmails.at(-1).html;
  assert.equal(html.includes("<script>"), false);
  assert.equal(html.includes("<img"), false);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /&lt;img/);
});

test("required visitor email and valid product are enforced", async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Asha",
      phone: "12345",
      city: "Bengaluru",
      product: "unknown",
    }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: "Validation failed.",
    details: {
      email: "This field is required.",
      product: "Select a valid product.",
    },
  });
});

test("disallowed origin is rejected and localhost is allowed in development", async () => {
  const rejected = await fetch(`${baseUrl}/health`, {
    headers: { Origin: "https://example.com" },
  });
  assert.equal(rejected.status, 403);

  const local = await fetch(`${baseUrl}/health`, {
    headers: { Origin: "http://localhost:3000" },
  });
  assert.equal(local.status, 200);
  assert.equal(local.headers.get("access-control-allow-origin"), "http://localhost:3000");
});
