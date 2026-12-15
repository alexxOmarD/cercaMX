// Worker de Cerca: sirve la API en /api/* y la PWA (web/dist) como assets.
import { Hono } from "hono";
import type { AppEnv } from "./db";
import cobro from "./routes/cobro";
import webhooks from "./routes/webhooks";
import pedidos from "./routes/pedidos";
import comercios from "./routes/comercios";
import familia from "./routes/familia";
import entrega from "./routes/entrega";

const app = new Hono<AppEnv>();

app.get("/api/health", (c) => c.json({ ok: true }));

// Cada tarea edita solo su archivo de rutas; aquí solo se montan.
app.route("/api", pedidos); //   CER-006: POST /pedidos · GET /pedidos/:id lo sirve CER-004 en cobro
app.route("/api", cobro); //     CER-004: POST /pedidos/:id/cobro · GET /pedidos/:id
app.route("/api", webhooks); //  CER-004: POST /webhooks/pey
app.route("/api", comercios); // CER-006: GET /comercios/:slug
app.route("/api", familia); //   CER-007: /pedidos/:id/familia · /familia/:token
app.route("/api", entrega); //   CER-005: POST /pedidos/:id/entrega

app.notFound((c) => (c.req.path.startsWith("/api/") ? c.json({ error: "no_encontrado" }, 404) : c.text("Not found", 404)));

export default app;
