// Gets a Pinterest API token. Usage: bun --env-file=.env.local scripts/pinterest-token.ts
// Needs PINTEREST_APP_ID and PINTEREST_APP_SECRET, and the redirect URI below
// registered on the app at https://developers.pinterest.com/apps/
const { PINTEREST_APP_ID: id, PINTEREST_APP_SECRET: secret } = process.env;
if (!id || !secret) throw new Error("Set PINTEREST_APP_ID and PINTEREST_APP_SECRET in .env.local");

const redirectUri = "http://localhost:8085/callback";
const scope = "user_accounts:read,boards:read,boards:write,pins:read,pins:write";
const state = crypto.randomUUID();

const server = Bun.serve({
  hostname: "localhost",
  port: 8085,
  async fetch(request) {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    if (url.pathname !== "/callback" || url.searchParams.get("state") !== state || !code) {
      return new Response("Invalid callback", { status: 400 });
    }

    const response = await fetch("https://api.pinterest.com/v5/oauth/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`${id}:${secret}`)}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirectUri }),
    });
    console.log(response.status, await response.text());
    setTimeout(() => server.stop().then(() => process.exit(response.ok ? 0 : 1)), 500);

    return new Response(response.ok ? "Done. Check your terminal." : "Failed. Check your terminal.");
  },
});

console.log(
  `Open this URL:\n\nhttps://www.pinterest.com/oauth/?${new URLSearchParams({
    client_id: id,
    redirect_uri: redirectUri,
    response_type: "code",
    scope,
    state,
  })}\n`,
);

export {};
