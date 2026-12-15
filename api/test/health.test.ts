import { describe, expect, it } from "vitest";
import app from "../src/index";
import { createTestDb } from "@cerca/shared/testing/sqlite-d1.ts";

describe("esqueleto", () => {
  it("health_endpoint_returns_ok", async () => {
    const res = await app.request("/api/health", {}, { DB: createTestDb() });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("seed_has_active_demo_merchant_with_catalog", async () => {
    const db = createTestDb();
    const comercio = await db
      .prepare("SELECT * FROM comercio WHERE slug = ?")
      .bind("dona-lupita")
      .first<{ id: string; estado_activacion: string; demo_data: number }>();
    expect(comercio?.estado_activacion).toBe("ACTIVO");
    expect(comercio?.demo_data).toBe(1);
    const { results } = await db
      .prepare("SELECT * FROM producto WHERE comercio_id = ? AND activo = 1")
      .bind(comercio!.id)
      .all<{ precio_centavos: number }>();
    expect(results.length).toBeGreaterThanOrEqual(3);
    expect(results.length).toBeLessThanOrEqual(5);
    for (const p of results) expect(Number.isInteger(p.precio_centavos)).toBe(true);
  });
});
