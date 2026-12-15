// Fake de D1 para pruebas en Node: aplica las migraciones de api/migrations sobre node:sqlite en memoria.
// Implementa solo lo que usa Cerca: prepare().bind().first()/all()/run() y batch().
import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// node:sqlite se carga con require: el bundler de vitest 2 no lo reconoce como builtin.
const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite") as typeof import("node:sqlite");
type DatabaseSync = InstanceType<typeof DatabaseSync>;

const MIGRATIONS = fileURLToPath(new URL("../../api/migrations/", import.meta.url));

class Stmt {
  constructor(private db: DatabaseSync, private sql: string, private args: unknown[] = []) {}
  bind(...args: unknown[]) {
    return new Stmt(this.db, this.sql, args);
  }
  async first<T = Record<string, unknown>>(col?: string): Promise<T | null> {
    const row = this.db.prepare(this.sql).get(...(this.args as never[])) as Record<string, unknown> | undefined;
    if (!row) return null;
    return (col ? row[col] : { ...row }) as T;
  }
  async all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: true }> {
    const rows = this.db.prepare(this.sql).all(...(this.args as never[])) as Record<string, unknown>[];
    return { results: rows.map((r) => ({ ...r })) as T[], success: true };
  }
  async run() {
    const r = this.db.prepare(this.sql).run(...(this.args as never[]));
    return { success: true, meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
  }
}

export function createTestDb(): D1DatabaseLike {
  const db = new DatabaseSync(":memory:");
  for (const f of readdirSync(MIGRATIONS).filter((n) => n.endsWith(".sql")).sort()) {
    db.exec(readFileSync(join(MIGRATIONS, f), "utf8"));
  }
  return {
    prepare: (sql: string) => new Stmt(db, sql),
    batch: async (stmts: Stmt[]) => Promise.all(stmts.map((s) => s.run())),
    exec: async (sql: string) => {
      db.exec(sql);
      return { count: 1 };
    },
  } as unknown as D1DatabaseLike;
}

// Tipo mínimo compatible con D1Database para no depender de workers-types en shared/.
export type D1StatementLike = {
  bind(...args: unknown[]): D1StatementLike;
  first<T = Record<string, unknown>>(col?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
};
export type D1DatabaseLike = {
  prepare(sql: string): D1StatementLike;
  batch(stmts: unknown[]): Promise<unknown[]>;
};
