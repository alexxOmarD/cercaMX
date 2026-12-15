// Reconciliation check: GET /transaction/{id} (status PENDING|PAID) and saves the answer.
//   node spikes/pey/consultar.mjs <transactionId>
import { loadEnv, pey, save } from "./lib.mjs";

loadEnv();
const id = process.argv[2];
if (!id) { console.error("Uso: node spikes/pey/consultar.mjs <transactionId>"); process.exit(2); }
const { status, json } = await pey("GET", `/transaction/${encodeURIComponent(id)}`);
const file = save(`transaction-${id}.json`, { status, response: json });
console.log(`${status} · ${json.status ?? json.error?.type} · ${file}`);
