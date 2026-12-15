// Creates a real CoDi QR in production (default $0.01) and saves pey's response.
//   node spikes/pey/crear-qr.mjs [amountPesos] [--bank-account ID]
// Needs PEY_API_KEY in .env.local. Writes captured/codi-qr-response.json and captured/qr.png.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadEnv, pey, save, CAPTURED } from "./lib.mjs";

loadEnv();
const args = process.argv.slice(2);
const amount = Number(args.find((a) => /^\d+(\.\d+)?$/.test(a)) ?? "0.01");
const bi = args.indexOf("--bank-account");
const bankAccountId = bi >= 0 ? args[bi + 1] : process.env.PEY_BANK_ACCOUNT_ID;
const numRef = String(Math.floor(Math.random() * 9_000_000) + 1_000_000);

const body = {
  amount,
  concept: "Cerca spike",          // <= 40 chars; the payer's bank shows it
  expiration: 600,                 // >= 360 s
  numRef,
  generateImage: true,
  metadata: { spike: "CER-002", numRef },
};
if (bankAccountId) body.bankAccountId = bankAccountId;

const { status, json } = await pey("POST", "/codi/qr", body);
const sentAt = Math.floor(Date.now() / 1000);
const { qrImage, ...rest } = json;
const file = save("codi-qr-response.json", { request: body, status, sentAt, response: { ...rest, qrImage: qrImage ? "<png base64 saved to qr.png>" : qrImage } });

if (status !== 201) {
  console.error(`pey respondió ${status}:`, JSON.stringify(json));
  console.error(`Guardado en ${file}`);
  process.exit(1);
}
if (qrImage) writeFileSync(join(CAPTURED, "qr.png"), Buffer.from(qrImage, "base64"));
console.log(`QR creado · IDC ${json.id} · $${amount} · numRef ${numRef} · vence en 600 s`);
console.log(`Escanéalo desde tu app bancaria: ${join(CAPTURED, "qr.png")}`);
console.log(`Respuesta: ${file}`);
