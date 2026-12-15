// Shared helpers for the pey spike. Node 18+, no dependencies.
// Secrets come only from .env.local (git-ignored) or the environment; never printed.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createHmac, timingSafeEqual } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const HERE = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(HERE, "..", "..");
export const CAPTURED = join(HERE, "captured");
export const API = process.env.PEY_API_BASE || "https://api.pey.mx";

export function loadEnv() {
  const file = join(ROOT, ".env.local");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

export function need(name) {
  const v = process.env[name];
  if (!v) {
    console.error(`Falta ${name}: ponlo en .env.local (git-ignored), nunca en el repo.`);
    process.exit(2);
  }
  return v;
}

export async function pey(method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: {
      Authorization: `Bearer ${need("PEY_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { json = { raw: text }; }
  return { status: res.status, json };
}

// Personal data of the payer (CLABE, tracking key) is masked before anything is written to the repo.
export function mask(value) {
  if (Array.isArray(value)) return value.map(mask);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if ((k === "clabe" || k === "trackingKey") && typeof v === "string") {
        out[k] = v.length > 4 ? "*".repeat(v.length - 4) + v.slice(-4) : "****";
      } else out[k] = mask(v);
    }
    return out;
  }
  return value;
}

export function save(name, data) {
  mkdirSync(CAPTURED, { recursive: true });
  const file = join(CAPTURED, name);
  writeFileSync(file, JSON.stringify(mask(data), null, 2) + "\n");
  return file;
}

// Standard Webhooks (https://www.standardwebhooks.com/): HMAC-SHA256 over
// `${webhook-id}.${webhook-timestamp}.${rawBody}` with the base64 part of `whsec_...`;
// header `webhook-signature` holds space-separated `v1,<base64>` entries.
// pey's docs only name `webhook-id`; the other two names come from the standard: this spike confirms them.
export function verifyStandardWebhook(rawBody, headers, secret, toleranceSec = 300, now = Date.now() / 1000) {
  const id = headers["webhook-id"];
  const ts = headers["webhook-timestamp"];
  const sig = headers["webhook-signature"];
  if (!id || !ts || !sig) return { ok: false, reason: "missing webhook-id/timestamp/signature header" };
  if (!/^\d+$/.test(ts) || Math.abs(now - Number(ts)) > toleranceSec) return { ok: false, reason: "timestamp outside tolerance" };
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", key).update(`${id}.${ts}.${rawBody}`).digest();
  for (const part of sig.split(" ")) {
    const [version, b64] = part.split(",");
    if (version !== "v1" || !b64) continue;
    const got = Buffer.from(b64, "base64");
    if (got.length === expected.length && timingSafeEqual(got, expected)) return { ok: true };
  }
  return { ok: false, reason: "no v1 signature matches" };
}
