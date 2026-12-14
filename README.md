# Waypave Signature Cleaning

A responsive Next.js website with a Node.js inquiry endpoint.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and configure an SMTP account. Set `SMTP_FROM` to a sender address authorized by your provider. Use `SMTP_SECURE=true` for implicit TLS (usually port 465); use `false` for STARTTLS (usually port 587).
3. Run `npm run dev` and open `http://localhost:3000`.

The quote form sends inquiries to `waypavesignaturecleaning@gmail.com`. If SMTP is not configured or delivery fails, the site reports the failure and offers a prefilled WhatsApp handoff instead; inquiries are not stored. Keep SMTP credentials private and deploy over HTTPS. The form includes a honeypot, but production deployments should also configure rate limiting and/or CAPTCHA at the hosting layer.

The lifestyle photos are illustrative, not completed projects. Replace them only with appropriately licensed assets; add project photos and testimonials only with consent and verification.

Run `npm test` for inquiry validation tests and `npm run build` for a production build.
