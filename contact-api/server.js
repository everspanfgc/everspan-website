"use strict";

const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { Resend } = require("resend");

const sender = "Everspan Website <website@send.everspan.in>";
const recipient = "everspan.fgc@gmail.com";
const subject = "New Website Enquiry – Everspan";
const allowedOrigins = new Set([
  "https://everspan.in",
  "https://staging.everspan.in",
]);
const products = new Map([
  ["rebar", "GFRP Rebar"],
  ["fiber", "Concrete Reinforcement Fibers"],
  ["admixture", "Nanocon Mix / Admixture"],
  ["profile", "GFRP Profile"],
  ["bent-elements", "GFRP Bent Elements"],
  ["other", "Other / not sure"],
]);

function isAllowedOrigin(origin, environment) {
  if (allowedOrigins.has(origin)) {
    return true;
  }

  if (environment !== "development") {
    return false;
  }

  try {
    const url = new URL(origin);
    return url.protocol === "http:"
      && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function readContact(body) {
  const errors = {};
  const values = {};
  const fields = {
    name: { required: true, maxLength: 120 },
    email: { required: true, maxLength: 254 },
    phone: { required: true, maxLength: 40 },
    city: { required: true, maxLength: 100 },
    product: { required: false, maxLength: 40 },
    message: { required: false, maxLength: 5000 },
  };

  for (const [field, rules] of Object.entries(fields)) {
    const input = body[field];
    if (input === undefined || input === null || input === "") {
      if (rules.required) {
        errors[field] = "This field is required.";
      } else {
        values[field] = "";
      }
      continue;
    }

    if (typeof input !== "string") {
      errors[field] = "Must be a string.";
      continue;
    }

    const value = input.trim();
    if (!value) {
      if (rules.required) {
        errors[field] = "This field is required.";
      } else {
        values[field] = "";
      }
      continue;
    }

    if (value.length > rules.maxLength) {
      errors[field] = `Must be ${rules.maxLength} characters or fewer.`;
      continue;
    }

    if (field !== "message" && /[\u0000-\u001f\u007f]/.test(value)) {
      errors[field] = "Contains invalid characters.";
      continue;
    }

    values[field] = value;
  }

  if (values.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email)) {
    errors.email = "Must be a valid email address.";
  }

  if (values.product && !products.has(values.product)) {
    errors.product = "Select a valid product.";
  }

  return { errors, values };
}

function createApp(options = {}) {
  const environment = options.environment ?? process.env.NODE_ENV;
  const emailClient = options.emailClient
    ?? (process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null);
  const sendEmail = options.sendEmail
    ?? (emailClient ? (message) => emailClient.emails.send(message) : null);
  const app = express();

  app.disable("x-powered-by");
  app.use((req, res, next) => {
    const origin = req.get("Origin");
    if (!origin) {
      return next();
    }

    if (!isAllowedOrigin(origin, environment)) {
      return res.status(403).json({ error: "Origin is not allowed." });
    }

    res.vary("Origin");
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");
    res.set("Access-Control-Max-Age", "600");

    if (req.method === "OPTIONS") {
      return res.status(204).end();
    }
    return next();
  });

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  const contactRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({ error: "Too many requests. Please try again later." });
    },
  });

  app.post(
    ["/contact", "/api/contact"],
    contactRateLimit,
    express.json({ limit: "10kb", strict: true }),
    async (req, res, next) => {
      if (!req.is("application/json")) {
        return res.status(415).json({ error: "Content-Type must be application/json." });
      }

      if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({ error: "Request body must be a JSON object." });
      }

      const { errors, values } = readContact(req.body);
      if (Object.keys(errors).length > 0) {
        return res.status(400).json({
          error: "Validation failed.",
          details: errors,
        });
      }

      if (!sendEmail) {
        return res.status(503).json({ error: "Email service is not configured." });
      }

      const productLabel = products.get(values.product) || "Not selected";
      const htmlMessage = escapeHtml(values.message).replace(/\r\n|\r|\n/g, "<br>");
      const email = {
        from: sender,
        to: recipient,
        replyTo: values.email,
        subject,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Phone: ${values.phone}`,
          `City: ${values.city}`,
          `Product: ${productLabel}`,
          "",
          "Project details:",
          values.message || "Not provided",
        ].join("\n"),
        html: [
          `<p><strong>Name:</strong> ${escapeHtml(values.name)}</p>`,
          `<p><strong>Email:</strong> ${escapeHtml(values.email)}</p>`,
          `<p><strong>Phone:</strong> ${escapeHtml(values.phone)}</p>`,
          `<p><strong>City:</strong> ${escapeHtml(values.city)}</p>`,
          `<p><strong>Product:</strong> ${escapeHtml(productLabel)}</p>`,
          `<p><strong>Project details:</strong><br>${htmlMessage || "Not provided"}</p>`,
        ].join(""),
      };

      try {
        const result = await sendEmail(email);
        if (result?.error) {
          console.error("Contact email delivery failed:", result.error.message || "Resend error");
          return res.status(502).json({ error: "Unable to send your enquiry right now." });
        }
        return res.status(200).json({ message: "Your enquiry was sent successfully." });
      } catch (error) {
        console.error("Contact email delivery failed:", error.message || "Unexpected error");
        return res.status(502).json({ error: "Unable to send your enquiry right now." });
      }
    },
  );

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found." });
  });

  app.use((error, _req, res, _next) => {
    if (error.type === "entity.too.large") {
      return res.status(413).json({ error: "Request body is too large." });
    }
    if (error instanceof SyntaxError && "body" in error) {
      return res.status(400).json({ error: "Request body must contain valid JSON." });
    }
    console.error("Contact API request failed:", error.message || "Unexpected error");
    return res.status(500).json({ error: "An unexpected error occurred." });
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, "0.0.0.0", () => {
    console.log(`Everspan contact API listening on port ${port}`);
  });
}

module.exports = { createApp };
