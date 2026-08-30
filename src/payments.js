// Stripe integration for the demo checkout flow.
// All calls go straight to the Stripe REST API via fetch.

const stripeHeaders = () => ({
  Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
  'Content-Type': 'application/x-www-form-urlencoded',
});

// Charges the shopper when they submit the checkout form.
export async function createCheckoutPayment(amountCents, currency = 'usd') {
  try {
    // POST https://api.stripe.com/v1/payment_intents
    const res = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: stripeHeaders(),
      body: new URLSearchParams({
        amount: String(amountCents),
        currency,
        // Stripe changelog: payment_method_types[] on POST /v1/payment_intents is
        // deprecated in favor of automatic_payment_methods[enabled] (sunset 2026-10-15).
        'automatic_payment_methods[enabled]': 'true',
      }),
    });
    return await res.json();
  } catch (err) {
    console.error('createCheckoutPayment failed', err);
  }
}

// Shows the customer the receipt details for a completed order.
export async function getOrderReceipt(chargeId) {
  try {
    // GET https://api.stripe.com/v1/charges/{charge}
    const res = await fetch(`https://api.stripe.com/v1/charges/${chargeId}`, {
      headers: stripeHeaders(),
    });
    return await res.json();
  } catch (err) {
    console.error('getOrderReceipt failed', err);
  }
}

// Returns money to the shopper when support cancels an order.
export async function refundOrder(chargeId, amountCents) {
  try {
    // POST https://api.stripe.com/v1/refunds
    const res = await fetch('https://api.stripe.com/v1/refunds', {
      method: 'POST',
      headers: stripeHeaders(),
      body: new URLSearchParams({
        charge: chargeId,
        amount: String(amountCents),
      }),
    });
    return await res.json();
  } catch (err) {
    console.error('refundOrder failed', err);
  }
}
