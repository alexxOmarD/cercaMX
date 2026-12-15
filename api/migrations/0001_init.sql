-- Cerca · esquema inicial (IDEA §6). Montos en centavos enteros.
CREATE TABLE comercio (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  zona TEXT,
  horario TEXT,
  estado_activacion TEXT NOT NULL CHECK (estado_activacion IN ('PENDIENTE','ACTIVO')),
  pey_bank_account_id TEXT,
  demo_data INTEGER NOT NULL DEFAULT 0,
  creado_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE producto (
  id TEXT PRIMARY KEY,
  comercio_id TEXT NOT NULL REFERENCES comercio(id),
  nombre TEXT NOT NULL,
  precio_centavos INTEGER NOT NULL CHECK (precio_centavos > 0),
  foto_url TEXT,
  activo INTEGER NOT NULL DEFAULT 1,
  demo_data INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE pedido (
  id TEXT PRIMARY KEY,
  comercio_id TEXT NOT NULL REFERENCES comercio(id),
  importe_centavos INTEGER NOT NULL CHECK (importe_centavos > 0),
  origen TEXT NOT NULL CHECK (origen IN ('CALCULADORA','COMPRA')),
  modo TEXT CHECK (modo IN ('EXPRESS','FACIL')),
  pagador TEXT NOT NULL DEFAULT 'COMPRADOR' CHECK (pagador IN ('COMPRADOR','FAMILIAR')),
  estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('PENDIENTE','PAGADO','ENTREGADO')),
  token_comprador TEXT,
  creado_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  pagado_en TEXT,
  entregado_en TEXT
);

CREATE TABLE pedido_item (
  pedido_id TEXT NOT NULL REFERENCES pedido(id),
  producto_id TEXT NOT NULL REFERENCES producto(id),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unit_centavos INTEGER NOT NULL,
  PRIMARY KEY (pedido_id, producto_id)
);

CREATE TABLE solicitud_cobro (
  id TEXT PRIMARY KEY,
  pedido_id TEXT NOT NULL REFERENCES pedido(id),
  via TEXT NOT NULL CHECK (via IN ('QR','PUSH','LINK')),
  provider TEXT NOT NULL DEFAULT 'pey',
  provider_ref TEXT NOT NULL,
  qr_string TEXT,
  url TEXT,
  expira_en TEXT,
  estado TEXT NOT NULL DEFAULT 'ABIERTA' CHECK (estado IN ('ABIERTA','PAGADA','EXPIRADA')),
  creado_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX solicitud_cobro_ref ON solicitud_cobro(provider_ref);

CREATE TABLE evento_pago (
  webhook_id TEXT PRIMARY KEY,
  tipo TEXT NOT NULL,
  transaction_id TEXT,
  provider_ref TEXT,
  monto_centavos INTEGER,
  payment_method TEXT,
  date_paid TEXT,
  firma_valida INTEGER NOT NULL,
  resultado TEXT CHECK (resultado IN ('APLICADO','DUPLICADO','TARDIO','MONTO_DISTINTO','SIN_SOLICITUD','FIRMA_INVALIDA')),
  payload TEXT,
  recibido_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  procesado_en TEXT
);
CREATE INDEX evento_pago_tx ON evento_pago(transaction_id);

CREATE TABLE enlace_familia (
  token TEXT PRIMARY KEY,
  pedido_id TEXT NOT NULL REFERENCES pedido(id),
  telefono_ultimos4 TEXT,
  caduca_en TEXT NOT NULL,
  abierto_en TEXT,
  pagado_en TEXT,
  revocado INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE entrega (
  pedido_id TEXT PRIMARY KEY REFERENCES pedido(id),
  entregado_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  marcado_por TEXT NOT NULL
);
