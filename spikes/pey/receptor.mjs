// Local webhook receiver for the spike. Saves every request's raw body + webhook-* headers
// and checks the Standard Webhooks signature with PEY_WEBHOOK_SECRET (if set).
//   node spikes/pey/receptor.mjs [port]      (default 8787)
// Expose it with a tunnel (e.g. `cloudflared tunnel --url http://localhost:8787`) and register
// https://<tunnel>/webhooks/pey in portal.pey.mx/developers → API key → engrane → Crear Webhook.
import { createServer } from "node:http";
import { loadEnv, save, verifyStandardWebhook } from "./lib.mjs";

loadEnv();
const port = Number(process.argv[2] || process.env.PORT || 8787);
const secret = process.env.PEY_WEBHOOK_SECRET;
if (!secret) console.warn("PEY_WEBHOOK_SECRET no está: se guardan los webhooks sin verificar firma.");

createServer((req, res) => {
  const chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    const raw = Buffer.concat(chunks).toString("utf8");
    const headers = {};
    for (const [k, v] of Object.entries(req.headers)) {
      if (k.startsWith("webhook-") || ["content-type", "user-agent"].includes(k)) headers[k] = v;
    }
    let body = null;
    try { body = JSON.parse(raw); } catch {}
    const check = secret ? verifyStandardWebhook(raw, headers, secret) : { ok: null, reason: "no secret" };
    const receivedAt = Math.floor(Date.now() / 1000);
    const type = (body && body.type) || "unknown";
    const name = `${receivedAt}-${type.replace(/[^a-z0-9._-]/gi, "_")}.json`;
    // rawBody is kept verbatim only when it holds no payer data; the parsed body is masked by save().
    const file = save(name, {
      method: req.method, path: req.url, receivedAt, headers, signature: check, body,
      rawBodyLength: raw.length,
    });
    console.log(`${req.method} ${req.url} · ${type} · firma ${check.ok === true ? "VÁLIDA" : check.ok === false ? "INVÁLIDA (" + check.reason + ")" : "sin verificar"} · ${file}`);
    res.writeHead(check.ok === false ? 400 : 200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ received: true }));
  });
}).listen(port, () => console.log(`Receptor en http://localhost:${port}/webhooks/pey`));
