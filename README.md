# payments-demo-api

A small sample checkout service: a shopper signs in, pays for an order, and gets
a text message confirming it. Everything talks to third-party APIs directly over
`fetch` — no SDKs, no build step, no dependencies — so the endpoint paths stay
visible in the source and easy to grep.

## Integrations

- **Stripe** (`src/payments.js`) — create a payment intent, retrieve a charge, issue a refund.
- **Twilio** (`src/notifications.js`) — send the order confirmation SMS and check its delivery status.
- **Auth0** (`src/auth.js`) — get a management token and look up the signed-in user.

Copy `.env.example` to `.env` and fill in the credentials before running anything.
