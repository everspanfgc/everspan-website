"use strict";

const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });

const express = require("express");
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
  ["fiber", "Concrete Fiber"],
  ["profile", "FRP Profiles"],
  ["bent-elements", "GFRP Bent Elements"],
  ["cable-tray", "FRP Cable Tray"],
  ["moulded-grating", "FRP Moulded Grating"],
  ["ready-plaster", "Ready Plaster"],
  ["block-joint", "Block Joint Mortar"],
  ["other", "Other / not sure"],
]);
const allowedFields = new Set([
  "requestType",
  "name",
  "phone",
  "city",
  "product",
  "productName",
  "message",
  "company",
  "email",
  "profession",
  "address",
  "website",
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

function readContact(body, requestType) {
  const errors = {};
  const values = {};
  const fields = {
    name: { required: true, maxLength: 120 },
    phone: { required: true, maxLength: 40 },
    city: { required: requestType === "contact", maxLength: 100 },
    product: { required: false, maxLength: 40 },
    productName: { required: false, maxLength: 120 },
    message: { required: false, maxLength: 5000 },
    company: { required: false, maxLength: 120 },
    email: { required: false, maxLength: 254 },
    profession: { required: false, maxLength: 20 },
    address: { required: requestType === "sample", maxLength: 300 },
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

    let value = input.normalize("NFC").trim();
    if (field === "name" || field === "city" || field === "company") {
      value = value.replace(/\s+/g, " ");
    } else if (field === "phone") {
      value = value.replace(/\s+/g, " ");
    } else if (field === "message") {
      value = value.replace(/\r\n?/g, "\n");
    }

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

    const invalidControls = field === "message"
      ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/
      : /[\u0000-\u001f\u007f]/;
    if (invalidControls.test(value)) {
      errors[field] = "Contains invalid characters.";
      continue;
    }

    values[field] = value;
  }

  for (const field of ["name", "city"]) {
    if (values[field] && !/[\p{L}\p{N}]/u.test(values[field])) {
      errors[field] = "Must contain a letter or number.";
    }
  }

  if (values.phone) {
    const compactPhone = values.phone.replace(/[\s().-]/g, "");
    if (!/^(?:(?:\+|00)?91|0)?[1-9]\d{9}$/.test(compactPhone)) {
      errors.phone = "Enter a valid Indian phone number.";
    }
  }

  if (values.product && !products.has(values.product)) {
    errors.product = "Select a valid product.";
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (values.profession && !["engineer", "builder", "other"].includes(values.profession)) {
    errors.profession = "Select a valid profession.";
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

  app.post(
    ["/contact", "/api/contact"],
    express.json({ limit: "10kb", strict: true }),
    async (req, res) => {
      if (!req.is("application/json")) {
        return res.status(415).json({ error: "Content-Type must be application/json." });
      }

      if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({ error: "Request body must be a JSON object." });
      }

      if (req.body.website !== undefined && req.body.website !== "") {
        return res.status(200).json({ message: "Your enquiry was received." });
      }

      if (Object.keys(req.body).some((field) => !allowedFields.has(field))) {
        return res.status(400).json({ error: "Request contains unexpected fields." });
      }

      const requestType = req.body.requestType ?? "contact";
      if (typeof requestType !== "string" || !["contact", "quote", "sample"].includes(requestType)) {
        return res.status(400).json({ details: { requestType: "Select a valid request type." } });
      }

      const { errors, values } = readContact(req.body, requestType);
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
      const requestLabel = {
        contact: "Website Enquiry",
        quote: "Quote Request",
        sample: "Free Sample Request",
      }[requestType];
      const professionLabel = {
        engineer: "Engineer",
        builder: "Builder",
        other: "Others (for personal project)",
      }[values.profession] || "Not provided";
      const htmlMessage = escapeHtml(values.message).replace(/\n/g, "<br>");
      const htmlDetails = [
        `<p><strong>Name:</strong> ${escapeHtml(values.name)}</p>`,
        `<p><strong>Phone:</strong> ${escapeHtml(values.phone)}</p>`,
        ...(values.company ? [`<p><strong>Company:</strong> ${escapeHtml(values.company)}</p>`] : []),
        ...(values.email ? [`<p><strong>Email:</strong> ${escapeHtml(values.email)}</p>`] : []),
        ...(values.profession ? [`<p><strong>Profession:</strong> ${escapeHtml(professionLabel)}</p>`] : []),
        ...(values.address ? [`<p><strong>Sample delivery address:</strong> ${escapeHtml(values.address)}</p>`] : []),
        ...(values.city ? [`<p><strong>City:</strong> ${escapeHtml(values.city)}</p>`] : []),
        ...(requestType === "contact" || values.product ? [`<p><strong>Product:</strong> ${escapeHtml(productLabel)}</p>`] : []),
        ...(values.productName ? [`<p><strong>Product:</strong> ${escapeHtml(values.productName)}</p>`] : []),
        ...(values.message ? [`<p><strong>Project details:</strong><br>${htmlMessage}</p>`] : []),
      ];
      const email = {
        from: sender,
        to: recipient,
        subject: requestType === "contact" ? subject : `New ${requestLabel} – Everspan`,
        text: [
          `Request type: ${requestLabel}`,
          `Name: ${values.name}`,
          `Phone: ${values.phone}`,
          ...(values.company ? [`Company: ${values.company}`] : []),
          ...(values.email ? [`Email: ${values.email}`] : []),
          ...(values.profession ? [`Profession: ${professionLabel}`] : []),
          ...(values.address ? [`Sample delivery address: ${values.address}`] : []),
          ...(values.city ? [`City: ${values.city}`] : []),
          ...(requestType === "contact" || values.product ? [`Product: ${productLabel}`] : []),
          ...(values.productName ? [`Product: ${values.productName}`] : []),
          ...(values.message ? ["", "Project details:", values.message] : []),
        ].join("\n"),
        html: [`<p><strong>Request type:</strong> ${escapeHtml(requestLabel)}</p>`, ...htmlDetails].join(""),
      };

      try {
        const result = await sendEmail(email);
        if (result?.error) {
          console.error("Contact email delivery failed.");
          return res.status(502).json({ error: "Unable to send your enquiry right now." });
        }
        return res.status(200).json({ message: "Your enquiry was sent successfully." });
      } catch {
        console.error("Contact email delivery failed.");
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
    console.error("Contact API request failed.");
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
