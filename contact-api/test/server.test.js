"use strict";

const assert = require("node:assert/strict");
const { after, test } = require("node:test");
const { createApp } = require("../server");

const servers = new Set();
const defaultPayload = {
  name: "Asha Kumar",
  phone: "+91 98765 43210",
  city: "Bengaluru",
  product: "rebar",
  message: "A bridge project.",
  website: "",
};

async function withServer(callback, emailClient) {
  const sentEmails = [];
  const mockEmailClient = emailClient || {
    emails: {
      send: async (email) => {
        sentEmails.push(email);
        return { data: { id: "test-message" }, error: null };
      },
    },
  };
  const app = createApp({
    environment: "development",
    emailClient: mockEmailClient,
  });
  const server = app.listen(0, "127.0.0.1");
  servers.add(server);
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    await callback({
      baseUrl: `http://127.0.0.1:${server.address().port}`,
      sentEmails,
    });
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        servers.delete(server);
        error ? reject(error) : resolve();
      });
    });
  }
}

async function post(baseUrl, route, body, headers = {}) {
  return fetch(`${baseUrl}${route}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

after(async () => {
  await Promise.all([...servers].map((server) => new Promise((resolve) => server.close(resolve))));
});

test("successful enquiry without email sends the expected Resend message", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/api/contact", defaultPayload);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { message: "Your enquiry was sent successfully." });
    assert.equal(sentEmails.length, 1);
    assert.equal(sentEmails[0].from, "Everspan Website <website@send.everspan.in>");
    assert.equal(sentEmails[0].to, "everspan.fgc@gmail.com");
    assert.equal(sentEmails[0].subject, "New Website Enquiry – Everspan");
    assert.equal(Object.hasOwn(sentEmails[0], "replyTo"), false);
    assert.match(sentEmails[0].text, /Name: Asha Kumar/);
    assert.match(sentEmails[0].text, /Phone: \+91 98765 43210/);
    assert.match(sentEmails[0].text, /City: Bengaluru/);
    assert.match(sentEmails[0].text, /Product: GFRP Rebar/);
    assert.match(sentEmails[0].text, /A bridge project\./);
  });
});

test("block-joint enquiries use the Block Joint Mortar product name", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/api/contact", {
      ...defaultPayload,
      product: "block-joint",
    });

    assert.equal(response.status, 200);
    assert.match(sentEmails[0].text, /Product: Block Joint Mortar/);
  });
});

test("honeypot submission is silently rejected without sending email", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/contact", {
      ...defaultPayload,
      website: "spam",
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { message: "Your enquiry was received." });
    assert.equal(sentEmails.length, 0);
  });
});

test("missing required fields return validation details", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/contact", { name: "Asha", website: "" });

    assert.equal(response.status, 400);
    assert.deepEqual((await response.json()).details, {
      phone: "This field is required.",
      city: "This field is required.",
    });
    assert.equal(sentEmails.length, 0);
  });
});

test("invalid phone numbers and malformed payloads are rejected", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const invalidPhone = await post(baseUrl, "/contact", {
      ...defaultPayload,
      phone: "12345",
    });
    assert.equal(invalidPhone.status, 400);
    assert.equal((await invalidPhone.json()).details.phone, "Enter a valid Indian phone number.");

    const unexpectedField = await post(baseUrl, "/contact", {
      ...defaultPayload,
      unexpected: "not-accepted",
    });
    assert.equal(unexpectedField.status, 400);

    const malformedJson = await fetch(`${baseUrl}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    });
    assert.equal(malformedJson.status, 400);
    assert.equal(sentEmails.length, 0);
  });
});

test("product and project message are optional", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/contact", {
      name: "Asha",
      phone: "011 2345 6789",
      city: "Bengaluru",
      product: "",
      message: "",
      website: "",
    });

    test("quote requests accept optional city and comment and use a quote subject", async () => {
      await withServer(async ({ baseUrl, sentEmails }) => {
        const response = await post(baseUrl, "/contact", {
          requestType: "quote",
          name: "Asha Kumar",
          phone: "+91 98765 43210",
          city: "",
          message: "Please quote 2,000 metres of GFRP Rebar.",
          website: "",
        });

        assert.equal(response.status, 200);
        assert.match(sentEmails[0].subject, /Quote Request/);
        assert.match(sentEmails[0].text, /Please quote 2,000 metres/);
        assert.doesNotMatch(sentEmails[0].text, /City:/);
      });
    });

    test("sample requests require delivery address and include submitted details", async () => {
      await withServer(async ({ baseUrl, sentEmails }) => {
        const response = await post(baseUrl, "/contact", {
          requestType: "sample",
          name: "Asha Kumar",
          company: "Example Builders",
          phone: "+91 98765 43210",
          email: "asha@example.com",
          profession: "engineer",
          address: "12 Example Road",
          city: "Bengaluru",
          productName: "GFRP Rebar",
          website: "",
        });

        assert.equal(response.status, 200);
        assert.match(sentEmails[0].subject, /Free Sample Request/);
        assert.match(sentEmails[0].text, /Sample delivery address: 12 Example Road/);
        assert.match(sentEmails[0].text, /Product: GFRP Rebar/);
        assert.match(sentEmails[0].html, /asha@example\.com/);

        const missingAddress = await post(baseUrl, "/contact", {
          requestType: "sample",
          name: "Asha Kumar",
          phone: "+91 98765 43210",
          website: "",
        });
        assert.equal(missingAddress.status, 400);
        assert.equal((await missingAddress.json()).details.address, "This field is required.");
      });
    });

    test("sample requests reject malformed emails and unsupported professions", async () => {
      await withServer(async ({ baseUrl, sentEmails }) => {
        const response = await post(baseUrl, "/contact", {
          requestType: "sample",
          name: "Asha Kumar",
          phone: "+91 98765 43210",
          address: "12 Example Road",
          email: "not-an-email",
          profession: "architect",
          website: "",
        });
        assert.equal(response.status, 400);
        assert.equal((await response.json()).details.email, "Enter a valid email address.");
        assert.equal(sentEmails.length, 0);
      });
    });

    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 1);
    assert.match(sentEmails[0].text, /Product: Not selected/);
    assert.doesNotMatch(sentEmails[0].text, /Project details:/);
  });
});

test("Resend failure returns a generic error without provider details", async () => {
  await withServer(async ({ baseUrl }) => {
    const response = await post(baseUrl, "/contact", defaultPayload);

    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: "Unable to send your enquiry right now." });
  }, {
    emails: {
      send: async () => ({
        data: null,
        error: { message: "sensitive provider detail" },
      }),
    },
  });
});

test("both direct and prefix-stripped contact routes send enquiries", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const strippedRoute = await post(baseUrl, "/contact", {
      ...defaultPayload,
      city: "Pune",
    });
    const directRoute = await post(baseUrl, "/api/contact", {
      ...defaultPayload,
      city: "Mumbai",
    });

    assert.equal(strippedRoute.status, 200);
    assert.equal(directRoute.status, 200);
    assert.equal(sentEmails.length, 2);
  });
});

test("CORS accepts production and staging while rejecting unknown origins", async () => {
  await withServer(async ({ baseUrl }) => {
    for (const origin of ["https://everspan.in", "https://staging.everspan.in"]) {
      const response = await fetch(`${baseUrl}/health`, { headers: { Origin: origin } });
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("access-control-allow-origin"), origin);
    }

    const rejected = await fetch(`${baseUrl}/health`, {
      headers: { Origin: "https://example.com" },
    });
    assert.equal(rejected.status, 403);
  });
});

test("10 KB request body limit returns 413 and does not send email", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/contact", {
      ...defaultPayload,
      message: "x".repeat(11_000),
    });

    assert.equal(response.status, 413);
    assert.deepEqual(await response.json(), { error: "Request body is too large." });
    assert.equal(sentEmails.length, 0);
  });
});

test("email HTML escapes visitor-provided content", async () => {
  await withServer(async ({ baseUrl, sentEmails }) => {
    const response = await post(baseUrl, "/contact", {
      ...defaultPayload,
      message: "<img src=x onerror=alert(1)>",
    });

    assert.equal(response.status, 200);
    assert.doesNotMatch(sentEmails[0].html, /<img/);
    assert.match(sentEmails[0].html, /&lt;img/);
  });
});
