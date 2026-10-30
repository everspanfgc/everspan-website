# Everspan Contact API

Standalone Express backend for the statically exported Everspan website. It is deployed separately from Next.js; the website does not need (and must not use) a Next.js API route or server action.

## Requirements

- Node.js 20.9 or newer
- A Resend API key with permission to send from `website@send.everspan.in`

## Install and run locally

In the first PowerShell terminal:

```powershell
Set-Location .\contact-api
npm install
$env:RESEND_API_KEY = "re_your_key"
$env:NODE_ENV = "development"
$env:PORT = "3001"
npm start
```

In a second terminal at the repository root, run the website:

```powershell
npm install
npm run dev
```

The website detects localhost and submits to `http://localhost:3001/api/contact`. The local backend accepts that path directly. Its health endpoint is `http://localhost:3001/health`. Run backend tests from `contact-api/` with `npm test`.

The server binds to `0.0.0.0` and uses `process.env.PORT || 3000`; use port 3001 locally to avoid conflicting with Next.js on port 3000.

## Endpoints and proxy routing

- `GET /health` returns `{"status":"ok"}`.
- `POST /contact` and `POST /api/contact` send an enquiry and return JSON.
- Public frontend requests use `https://everspan.in/api/contact`. Enhance strips the `/api` proxy prefix, so Express receives `POST /contact`. Both paths are registered to support the public proxy and direct/local requests.

Successful requests return HTTP 200; invalid input returns HTTP 400, an oversized body returns HTTP 413, and delivery failures return a generic HTTP 502 response.

The API accepts JSON with these fields:

```json
{
  "name": "Asha Kumar",
  "email": "asha@example.com",
  "phone": "+91 98765 43210",
  "city": "Bengaluru",
  "product": "rebar",
  "message": "Please share details for our project."
}
```

`name`, `email`, `phone`, and `city` are required. `product` and `message` are optional. `product` must be one of `rebar`, `fiber`, `admixture`, `profile`, `bent-elements`, or `other`. Length limits are 120 characters for name, 254 for email, 40 for phone and product, 100 for city, and 5,000 for message. The JSON request body is limited to 10 KB.

The website form requires name, email, phone, and city, and has optional product and message fields. It posts the matching JSON field names to the backend; the visitor email is used as Reply-To.

## Email and request protections

- Resend credentials are read exclusively from `RESEND_API_KEY`.
- Sender: `Everspan Website <website@send.everspan.in>`
- Recipient: `everspan.fgc@gmail.com`
- Reply-To: the validated visitor email
- Subject: `New Website Enquiry – Everspan`
- User-provided content is HTML-escaped before inclusion in the email.
- Requests are limited to 10 per client IP per 15 minutes.
- Browser origins are restricted to `https://everspan.in` and `https://staging.everspan.in`. HTTP localhost origins are additionally allowed only when `NODE_ENV=development`. Requests without an `Origin` header are accepted for non-browser clients.
- Set `NODE_ENV=production` in production hosting to disable the local development origins.

All responses are JSON except successful CORS preflight requests, which return HTTP 204 with no body.

## Deploy

Deploy the contents of `contact-api/` as a standalone Node.js service. Configure the service with its assigned `PORT`, `NODE_ENV=production`, and `RESEND_API_KEY` as a private hosting environment variable. Do not put the Resend key in frontend settings, static files, or a `NEXT_PUBLIC_*` variable. Confirm the sender domain is verified in Resend and that the hosting proxy forwards public `/api/contact` to the service as `/contact`, following the same prefix-stripping behavior as `/api/health` to `/health`.

Build the static frontend at the repository root with `npm run build`, then publish the generated `out/` files to the website host. Deploy the backend separately; it must remain running to process form submissions.
