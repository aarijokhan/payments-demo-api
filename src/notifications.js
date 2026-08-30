// Twilio integration for order-related SMS.
// All calls go straight to the Twilio REST API via fetch.

const twilioAuthHeader = () =>
  'Basic ' +
  Buffer.from(
    `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`
  ).toString('base64');

// Texts the shopper once their order is paid for.
export async function sendOrderConfirmation(toPhone, orderId) {
  try {
    // POST https://api.twilio.com/2010-04-01/Accounts/{AccountSid}/Messages.json
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: twilioAuthHeader(),
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          To: toPhone,
          From: process.env.TWILIO_FROM_NUMBER,
          Body: `Thanks! Your order ${orderId} is confirmed.`,
        }),
      }
    );
    return await res.json();
  } catch (err) {
    console.error('sendOrderConfirmation failed', err);
  }
}

// Tells support whether the confirmation text actually landed.
export async function checkConfirmationDelivery(messageSid) {
  try {
    // GET https://api.twilio.com/2010-04-01/Accounts/{AccountSid}/Messages/{Sid}.json
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages/${messageSid}.json`,
      { headers: { Authorization: twilioAuthHeader() } }
    );
    return await res.json();
  } catch (err) {
    console.error('checkConfirmationDelivery failed', err);
  }
}
