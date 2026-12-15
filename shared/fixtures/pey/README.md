# Fixtures de pey

Formas tomadas de https://docs.pey.mx (openapi.json y páginas de webhooks). **No verificadas contra producción.**
CER-002 captura los payloads reales en `spikes/pey/captured/` y estos archivos se reemplazan con ellos.
Campos que el núcleo usa: QR → `id`, `qrString`; push → `transactionId`, `codiId`; link → `id`, `url`;
webhooks → `type`, `data.transactionId`, `data.amount` (pesos, se convierte a centavos), referencia de la solicitud.
