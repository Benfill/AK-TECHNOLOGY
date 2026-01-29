import crypto from "crypto";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_BASE = "https://sheets.googleapis.com/v4/spreadsheets";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing ${name} in environment.`);
  return v;
}

function getPrivateKey() {
  // Service account JSON private_key usually contains literal newlines.
  // When stored in .env, it's commonly escaped as \n.
  const raw = requiredEnv("GOOGLE_PRIVATE_KEY");
  return raw.includes("\\n") ? raw.replace(/\\n/g, "\n") : raw;
}

function base64url(input: Buffer | string) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, "utf8");
  return buf
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken() {
  const cacheKey = "__ak_google_token";
  const globalForToken = global as unknown as {
    [cacheKey]?: { token: string; expMs: number };
  };

  const cached = globalForToken[cacheKey];
  if (cached && Date.now() < cached.expMs - 60_000) return cached.token;

  const iss = requiredEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const scope = "https://www.googleapis.com/auth/spreadsheets";
  const aud = TOKEN_URL;
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + 3600;

  const header = { alg: "RS256", typ: "JWT" };
  const payload = { iss, scope, aud, iat: nowSec, exp: expSec };

  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(getPrivateKey());
  const assertion = `${unsigned}.${base64url(signature)}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    }).toString()
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Google token error (${res.status}): ${text.slice(0, 300)}`);
  }

  const json = (await res.json()) as { access_token: string; expires_in: number };
  globalForToken[cacheKey] = { token: json.access_token, expMs: Date.now() + json.expires_in * 1000 };
  return json.access_token;
}

async function sheetsFetch(path: string, init?: RequestInit) {
  const sheetId = requiredEnv("GOOGLE_SHEET_ID");
  const token = await getAccessToken();
  const url = `${SHEETS_BASE}/${sheetId}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      authorization: `Bearer ${token}`
    }
  });
  return res;
}

export async function readSheet(range: string) {
  const res = await sheetsFetch(
    `/values/${encodeURIComponent(range)}?majorDimension=ROWS&valueRenderOption=UNFORMATTED_VALUE`
  );
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Sheets read error (${res.status}): ${text.slice(0, 300)}`);
  }
  const json = (await res.json()) as { values?: (string | number | boolean)[][] };
  return json.values ?? [];
}

export async function appendSheet(range: string, rows: (string | number | boolean | null)[][]) {
  const res = await sheetsFetch(
    `/values/${encodeURIComponent(range)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ values: rows })
    }
  );
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Sheets append error (${res.status}): ${text.slice(0, 300)}`);
  }
}

