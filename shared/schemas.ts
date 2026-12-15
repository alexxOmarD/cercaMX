// Contrato de datos de Cerca (IDEA §6). Montos SIEMPRE en centavos enteros.
import { z } from "zod";

export const Centavos = z.number().int().positive();

export const EstadoActivacion = z.enum(["PENDIENTE", "ACTIVO"]);
export const Origen = z.enum(["CALCULADORA", "COMPRA"]);
export const Modo = z.enum(["EXPRESS", "FACIL"]);
export const Pagador = z.enum(["COMPRADOR", "FAMILIAR"]);
export const EstadoPedido = z.enum(["PENDIENTE", "PAGADO", "ENTREGADO"]);
export const Via = z.enum(["QR", "PUSH", "LINK"]);
export const EstadoSolicitud = z.enum(["ABIERTA", "PAGADA", "EXPIRADA"]);
export const TipoEvento = z.enum(["codi.qr.payment_received", "codi.pn.payment_received", "payment_link.status_updated"]);
export const ResultadoEvento = z.enum(["APLICADO", "DUPLICADO", "TARDIO", "MONTO_DISTINTO", "SIN_SOLICITUD", "FIRMA_INVALIDA"]);

export const Comercio = z.object({
  id: z.string(),
  nombre: z.string(),
  slug: z.string(),
  zona: z.string().nullable(),
  horario: z.string().nullable(),
  estado_activacion: EstadoActivacion,
  demo_data: z.boolean(),
});
export type Comercio = z.infer<typeof Comercio>;

export const Producto = z.object({
  id: z.string(),
  comercio_id: z.string(),
  nombre: z.string(),
  precio_centavos: Centavos,
  foto_url: z.string().nullable(),
  activo: z.boolean(),
});
export type Producto = z.infer<typeof Producto>;

export const ItemPedido = z.object({
  producto_id: z.string(),
  cantidad: z.number().int().positive().max(99),
  precio_unit_centavos: Centavos,
});
export type ItemPedido = z.infer<typeof ItemPedido>;

export const Pedido = z.object({
  id: z.string(),
  comercio_id: z.string(),
  items: z.array(ItemPedido),
  importe_centavos: Centavos,
  origen: Origen,
  modo: Modo.nullable(),
  pagador: Pagador,
  estado: EstadoPedido,
  creado_en: z.string(),
  pagado_en: z.string().nullable(),
  entregado_en: z.string().nullable(),
});
export type Pedido = z.infer<typeof Pedido>;

export const SolicitudCobro = z.object({
  id: z.string(),
  pedido_id: z.string(),
  via: Via,
  provider: z.literal("pey"),
  provider_ref: z.string(),
  qr_string: z.string().nullable(),
  url: z.string().nullable(),
  expira_en: z.string().nullable(),
  estado: EstadoSolicitud,
});
export type SolicitudCobro = z.infer<typeof SolicitudCobro>;

export const EventoPago = z.object({
  webhook_id: z.string(),
  tipo: TipoEvento,
  transaction_id: z.string().nullable(),
  provider_ref: z.string().nullable(),
  monto_centavos: z.number().int().nullable(),
  payment_method: z.enum(["CODI", "CARD"]).nullable(),
  date_paid: z.string().nullable(),
  firma_valida: z.boolean(),
  resultado: ResultadoEvento.nullable(),
});
export type EventoPago = z.infer<typeof EventoPago>;

export const EnlaceFamilia = z.object({
  token: z.string().min(22), // ≥ 128 bits en base64url
  pedido_id: z.string(),
  caduca_en: z.string(),
  abierto_en: z.string().nullable(),
  pagado_en: z.string().nullable(),
  revocado: z.boolean(),
});
export type EnlaceFamilia = z.infer<typeof EnlaceFamilia>;

export const Entrega = z.object({
  pedido_id: z.string(),
  entregado_en: z.string(),
  marcado_por: z.string(),
});
export type Entrega = z.infer<typeof Entrega>;

// ---- Contrato HTTP de la API (lo implementan CER-004..007) ----

/** POST /api/pedidos */
export const CrearPedidoBody = z.discriminatedUnion("origen", [
  z.object({ origen: z.literal("CALCULADORA"), comercio_slug: z.string(), importe_centavos: Centavos }),
  z.object({
    origen: z.literal("COMPRA"),
    comercio_slug: z.string(),
    items: z.array(z.object({ producto_id: z.string(), cantidad: z.number().int().positive().max(99) })).min(1),
    modo: Modo,
    pagador: Pagador.default("COMPRADOR"),
  }),
]);
export type CrearPedidoBody = z.infer<typeof CrearPedidoBody>;

/** POST /api/pedidos/:id/cobro */
export const CrearCobroBody = z.object({ via: z.enum(["qr", "push", "link"]), telefono: z.string().regex(/^\d{10}$/).optional() });
export type CrearCobroBody = z.infer<typeof CrearCobroBody>;

/** Respuesta de GET /api/pedidos/:id, que la app consulta cada 2–3 s */
export const EstadoPedidoResp = z.object({
  id: z.string(),
  estado: EstadoPedido,
  importe_centavos: Centavos,
  comercio_nombre: z.string(),
  pagado_en: z.string().nullable(),
  cobro: z
    .object({ via: Via, qr_string: z.string().nullable(), url: z.string().nullable(), expira_en: z.string().nullable(), estado: EstadoSolicitud })
    .nullable(),
});
export type EstadoPedidoResp = z.infer<typeof EstadoPedidoResp>;
