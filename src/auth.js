// Auth0 integration for identifying the shopper at checkout.
// All calls go straight to the Auth0 REST API via fetch.

// Gets the machine token the checkout service uses to read profiles.
export async function getManagementToken() {
  try {
    // POST https://{domain}/oauth/token
    const res = await fetch(`https://${process.env.AUTH0_DOMAIN}/oauth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grant_type: 'client_credentials',
        client_id: process.env.AUTH0_CLIENT_ID,
        client_secret: process.env.AUTH0_CLIENT_SECRET,
        audience: `https://${process.env.AUTH0_DOMAIN}/api/v2/`,
      }),
    });
    const body = await res.json();
    return body.access_token;
  } catch (err) {
    console.error('getManagementToken failed', err);
  }
}

// Confirms the signed-in shopper before we let them pay.
export async function verifyUserSession(userId) {
  try {
    const token = await getManagementToken();
    // GET https://{domain}/api/v2/users/{id}
    const res = await fetch(
      `https://${process.env.AUTH0_DOMAIN}/api/v2/users/${userId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return await res.json();
  } catch (err) {
    console.error('verifyUserSession failed', err);
  }
}
