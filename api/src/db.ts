// Bindings del Worker y utilidades de base de datos compartidas por las rutas.
export type Env = {
  DB: D1Database;
  ASSETS?: Fetcher;
  PEY_API_KEY?: string;
  PEY_WEBHOOK_SECRET?: string;
  PEY_BANK_ACCOUNT_ID?: string;
  PEY_API_BASE?: string;
  PUBLIC_BASE_URL?: string;
};

export type AppEnv = { Bindings: Env };

/** Id aleatorio con prefijo, p. ej. `ped_3f9a…`. */
export function nuevoId(prefijo: string): string {
  const b = crypto.getRandomValues(new Uint8Array(12));
  return `${prefijo}_${[...b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

export const ahoraIso = () => new Date().toISOString();
