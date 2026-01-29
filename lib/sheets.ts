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

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);
  try {
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        ...(init?.headers ?? {}),
        authorization: `Bearer ${token}`
      }
    });
    return res;
  } finally {
    clearTimeout(timeout);
  }
}

function hintFromGoogleErrorText(text: string) {
  if (text.includes("sheets.googleapis.com") && text.toLowerCase().includes("disabled")) {
    return "Enable Google Sheets API for the service account’s project, then retry.";
  }
  if (text.toLowerCase().includes("permission") || text.toLowerCase().includes("not have permission")) {
    return "Share the spreadsheet with the Service Account email (Editor).";
  }
  return "";
}

type SpreadsheetMeta = { sheets?: { properties?: { sheetId?: number; title?: string } }[] };

async function getSheetIdByTitle(title: string) {
  const cacheKey = "__ak_sheet_ids";
  const globalCache = global as unknown as { [cacheKey]?: Record<string, number> };
  const cached = globalCache[cacheKey];
  if (cached && cached[title] !== undefined) return cached[title];

  const res = await sheetsFetch(`?fields=sheets(properties(sheetId,title))`);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const hint = hintFromGoogleErrorText(text);
    throw new Error(
      `Sheets metadata error (${res.status}): ${text.slice(0, 300)}${hint ? ` — ${hint}` : ""}`
    );
  }
  const json = (await res.json()) as SpreadsheetMeta;
  const map: Record<string, number> = {};
  for (const s of json.sheets ?? []) {
    const t = s.properties?.title;
    const id = s.properties?.sheetId;
    if (typeof t === "string" && typeof id === "number") map[t] = id;
  }
  globalCache[cacheKey] = map;
  return map[title];
}

export async function readSheet(range: string) {
  const res = await sheetsFetch(
    `/values/${encodeURIComponent(range)}?majorDimension=ROWS&valueRenderOption=UNFORMATTED_VALUE`
  );
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const hint = hintFromGoogleErrorText(text);
    throw new Error(
      `Sheets read error (${res.status}): ${text.slice(0, 300)}${hint ? ` — ${hint}` : ""}`
    );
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
    const hint = hintFromGoogleErrorText(text);
    throw new Error(
      `Sheets append error (${res.status}): ${text.slice(0, 300)}${hint ? ` — ${hint}` : ""}`
    );
  }
}

export async function writeSheet(range: string, rows: (string | number | boolean | null)[][]) {
  const res = await sheetsFetch(`/values/${encodeURIComponent(range)}?valueInputOption=RAW`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ values: rows })
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const hint = hintFromGoogleErrorText(text);
    throw new Error(
      `Sheets write error (${res.status}): ${text.slice(0, 300)}${hint ? ` — ${hint}` : ""}`
    );
  }
}

export async function deleteSheetRow(sheetTitle: string, rowNumber1Based: number) {
  const sheetId = await getSheetIdByTitle(sheetTitle);
  if (typeof sheetId !== "number") throw new Error(`Sheet not found: ${sheetTitle}`);
  if (rowNumber1Based < 2) throw new Error("Refusing to delete header row.");

  const startIndex = rowNumber1Based - 1; // 0-based
  const endIndex = rowNumber1Based; // exclusive

  const res = await sheetsFetch(`:batchUpdate`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex,
              endIndex
            }
          }
        }
      ]
    })
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const hint = hintFromGoogleErrorText(text);
    throw new Error(
      `Sheets delete row error (${res.status}): ${text.slice(0, 300)}${hint ? ` — ${hint}` : ""}`
    );
  }
}
