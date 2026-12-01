# Everspan Contact API

Standalone Express 5 backend for the statically exported Everspan website. The backend runs separately; the website does not use a Next.js API route or server action.

## Setup and startup

Requirements: Node.js 20.9 or newer and a Resend API key authorized to send from `website@send.everspan.in`.

From the repository root in PowerShell:

```powershell
Set-Location .\contact-api
npm install
Copy-Item .env.example .env
```

Set `RESEND_API_KEY` privately in `contact-api/.env`; `.env` is ignored by Git. Never put the key in frontend code, static files, or a `NEXT_PUBLIC_*` variable. The backend loads its local `.env` and reads the key only from the server-side `process.env.RESEND_API_KEY`.

Start the backend on port 3001 so it does not conflict with Next.js:

```powershell
$env:NODE_ENV = "development"
$env:PORT = "3001"
npm start
```

In another terminal at the repository root, run `npm install` and `npm run dev`. On localhost, the contact form sends requests to port `3001` at `/api/contact`. The backend binds to `0.0.0.0` and uses `process.env.PORT || 3000`.

## Endpoints and request body

- `GET /health` returns `{"status":"ok"}`.
- `POST /contact` and `POST /api/contact` send contact enquiries.

The public website submits to `https://everspan.in/api/contact`. Hosting.com's Enhance proxy strips `/api` on the existing health mapping; configure the contact mapping the same way so Express receives `POST /contact`. Both routes are supported for direct and proxied requests.

Example request:

```json
{
  "name": "Asha Kumar",
  "phone": "+91 98765 43210",
  "city": "Bengaluru",
  "product": "rebar",
  "message": "Please share details for our project.",
  "website": ""
}
```

`name`, `phone`, and `city` are required. `product` and `message` are optional. `website` is a hidden honeypot and should be empty. Unexpected fields, non-object JSON, malformed JSON, and invalid field types are rejected.

## Validation and email

- Name: trimmed and whitespace-normalized, up to 120 characters, must contain a letter or number.
- Phone: up to 40 characters; accepts Indian 10-digit mobile or landline numbers, optional leading `0` or `+91`/`91`/`0091` country code, with common separators.
- City: trimmed and whitespace-normalized, up to 100 characters, must contain a letter or number.
- Product: optional; `rebar`, `fiber`, `profile`, `bent-elements`, `cable-tray`, `moulded-grating`, `ready-plaster`, `block-joint`, `crack-control-fibres`, or `other`.
- Message: optional, up to 5,000 characters.
- JSON request body: limited to 10 KB.

Email configuration:

- From: `Everspan Website <website@send.everspan.in>`
- To: `everspan.fgc@gmail.com`
- Subject: `New Website Enquiry – Everspan`
- Reply-To: omitted when no visitor email is submitted.

The email includes the name, phone, city, selected product or “Not selected”, and project message when provided. User-provided content is HTML-escaped. Resend failures return a generic JSON error without exposing provider details.

## Spam and request protections

- The form includes a visually hidden, non-focusable `website` honeypot. A populated honeypot is silently acknowledged without sending email.
- Server-side validation enforces the required fields, Indian phone format, allowed product values, and field limits.
- Requests are limited to 10 KB and browser CORS is restricted to `https://everspan.in` and `https://staging.everspan.in`. Localhost origins are allowed only with `NODE_ENV=development`.
- No IP-based rate limiting, forwarded-IP trust, submission-time check, or duplicate cache is used. Express does not trust `X-Forwarded-For`.

## Tests

Run `npm test` from `contact-api/`. Tests use a mocked Resend client and do not send real email.

## Deployment

Deploy `contact-api/` as a standalone Node service. Set `RESEND_API_KEY`, `NODE_ENV=production`, and the hosting-assigned `PORT` in the backend's private environment. No proxy trust setting is required. Ensure Enhance forwards public `/api/contact` to backend `/contact`. Build the static frontend at the repository root with `npm run build` and publish the generated `out/` files separately. Do not commit, expose, or place the Resend key in frontend settings.
