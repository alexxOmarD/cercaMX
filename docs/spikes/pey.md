# Spike CER-002 · primer cobro CoDi real con pey

Estado: **preparado, sin cobro real todavía.** Lo marcado *pendiente* se llena con la salida real de los scripts; nada de este archivo es un resultado inventado.

Fuentes leídas el 2026-12-15: `https://docs.pey.mx/openapi.json` (versión `2026-10-20`), `docs/webhooks/introduction`, `webhooks/codi/qr`, `webhooks/codi/pn`, `webhooks/payment-link/status-update`, `tutorials/getting-started/set-up-webhooks`.

## Qué dice la documentación (verificado)

| Tema | Dato | Fuente |
|---|---|---|
| Base URL | Solo producción: `https://api.pey.mx`. pey recomienda probar en producción con $0.01 | openapi.json `info` |
| Auth | `Authorization: Bearer <API key>` | openapi.json `securitySchemes` |
| `POST /codi/qr` | `amount` (≥ 0, pesos), `concept`, `expiration` (0 o ≥ 360 s), `numRef` (`^[0-9]{1,7}$`), `generateImage`, `bankAccountId`, `metadata` (≤ 50 llaves). `201` → `id` (IDC), `qrString`, `qrImage` (PNG base64 o null) | openapi.json |
| Errores QR | `400` INVALID_AMOUNT / INVALID_PARAMETER / INVALID_STATE («API key does not have CoDi enabled», falta `bankAccountId`) · `429` CALL_LIMIT_REACHED · `503` SERVICE_UNAVAILABLE | openapi.json |
| Conciliación | `GET /transaction/{id}` → `status` PENDING/PAID, `amount`, `paymentMethod` CODI/CARD, `payableType` API_CODI_QR/API_CODI_PN/PAYMENT_LINK, `payableId`, `datePaid` (epoch s) | openapi.json |
| Firma | «Usamos Standard Webhooks para firmar todas las solicitudes»; se verifica sobre el **cuerpo crudo**; secreto de ejemplo `whsec_…` | webhooks/introduction |
| Headers | Solo `webhook-id` aparece en la doc (llave de idempotencia). `webhook-timestamp` y `webhook-signature` vienen del estándar: **pendiente confirmarlos** con la captura real | webhooks/introduction |
| Payload QR | `type`, `amount` (pesos), `apiKeyId`, `bankAccountId` (solo si se mandó), `codiQrId` (IDC), `concept`, `datePaid` (epoch s), `metadata{clabe, bankCode, accountType, description, trackingKey, externalMetadata}`, `numRef`, `transactionId` (ULID). Un QR se puede pagar varias veces hasta vencer, cada pago con su `transactionId` | webhooks/codi/qr |
| Payload push | Igual que QR sin `codiQrId` | webhooks/codi/pn |
| Payload link | `type`, `paymentLinkId`, `status` (PROCESSING/PARTIAL/PAID), `clientReferenceId`, `remainingAmount`, `transactions[]{transactionId, paymentMethod, datePaid, amount, amountBreakdown, applicationFee, metadata}` | webhooks/payment-link/status-update |
| Registro | portal.pey.mx/developers → API key → engrane → URL → «Crear Webhook»; ahí se muestra el secreto. **Un solo webhook por API key.** Logs: engrane → «Webhook Logs» | set-up-webhooks |
| No documentado | Reintentos, tolerancia del timestamp, códigos de respuesta esperados, eventos de prueba | — |

Consecuencias para CER-004:
- Un QR puede recibir **varios pagos**: la idempotencia va por `webhook-id` **y** `transactionId`; un segundo pago al mismo QR no debe liberar otro pedido.
- `amount` llega en pesos con decimales: convertir a centavos con `Math.round(amount * 100)`.
- Para casar el webhook con la solicitud: QR → `codiQrId` = `id` de la respuesta; push → `transactionId`; link → `paymentLinkId`.
- El payload trae la CLABE del pagador en `metadata.clabe`: no guardarla completa (los scripts la enmascaran).

## Cómo correr el spike (lo hace un humano con acceso al Portal)

1. En `.env.local` (ignorado por git), en la raíz del repo:
   `PEY_API_KEY=…`, `PEY_WEBHOOK_SECRET=whsec_…` y, si el comercio tiene cuenta CoDi propia `ACTIVE`, `PEY_BANK_ACCOUNT_ID=…`.
2. Receptor: `node spikes/pey/receptor.mjs 8787`, y un túnel HTTPS público hacia ese puerto (por ejemplo `cloudflared tunnel --url http://localhost:8787`; no está instalado en esta máquina).
3. Registrar `https://<túnel>/webhooks/pey` en el Portal y copiar el secreto a `.env.local`; reiniciar el receptor.
4. `node spikes/pey/crear-qr.mjs 0.01` → abre `spikes/pey/captured/qr.png` y págalo desde una app bancaria con CoDi.
5. El receptor guarda `spikes/pey/captured/<epoch>-codi.qr.payment_received.json` con headers, verificación de firma y cuerpo (CLABE enmascarada).
6. `node spikes/pey/consultar.mjs <transactionId>` para la conciliación.
7. Copiar los JSON capturados a `shared/fixtures/pey/` cuando exista (CER-001).

Si se usa la **cuenta de prueba de pey** (CLABE pública de la doc): lo pagado no se devuelve y el banco del pagador muestra al titular de esa cuenta, no a Doña Lupita. Decirlo a quien paga.

## Resultados (pendiente)

| Pregunta | Resultado |
|---|---|
| ¿Se creó el QR en producción? | pendiente |
| Cuenta usada (propia `ACTIVE` o de prueba) | pendiente |
| Nombres exactos de los headers | pendiente (esperado: `webhook-id`, `webhook-timestamp`, `webhook-signature`) |
| ¿La firma `v1,<base64>` HMAC-SHA256 de Standard Webhooks valida? | pendiente — el verificador de `spikes/pey/lib.mjs` ya pasa el vector oficial del estándar |
| Latencia pago → webhook | pendiente |
| `/codi/pn` con qué bancos (validación 2) | pendiente |
| Plan B elegido para Familia | pendiente |
