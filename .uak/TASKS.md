# TASKS · stateless backlog

State lives on the `claims` branch (`uak status`); this file holds only tasks. IDs are `CER-NNN`.
Stack (IDEA §5, decidido): PWA React + TypeScript (Vite) en `web/`, Hono sobre Cloudflare Workers en `api/`, D1, contrato compartido en `shared/`, Vitest + Playwright. Un solo Worker sirve la API y los estáticos de `web/dist` (mismo origen, HTTPS).
Montos en centavos enteros. Cierre: hoy 18:00 CDMX; freeze 17:06. El cobro CoDi nunca se simula.

## CER-001 · Esqueleto desplegable con contrato de datos

- **Type:** setup
- **Priority:** P0
- **Estimate:** 45min
- **Depends on:** None
- **Paths:** package.json, package-lock.json, tsconfig.base.json, .github/workflows/, .env.example, web/package.json, web/index.html, web/vite.config.ts, web/tsconfig.json, web/public/manifest.webmanifest, web/src/main.tsx, web/src/App.tsx, web/src/features/, api/package.json, api/tsconfig.json, api/wrangler.toml, api/vitest.config.ts, api/src/index.ts, api/src/routes/, api/src/db.ts, api/migrations/, api/test/health.test.ts, shared/, e2e/, playwright.config.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Una sola tarea a propósito: es el esqueleto que dueña los lockfiles, la entrada y la configuración, para que las demás editen solo su carpeta
  - npm workspaces `web`, `api`, `shared`; todas las dependencias previsibles instaladas de una vez (react, react-dom, vite, vite-plugin-pwa, hono, wrangler, @cloudflare/workers-types, vitest, @playwright/test, zod)
  - `shared/schemas.ts`: tipos y zod de Comercio, Producto, Pedido, SolicitudCobro, EventoPago, EnlaceFamilia, Entrega (IDEA §6), montos en centavos
  - `api/migrations/0001_init.sql`: las tablas de §6 con `EventoPago.webhook_id` UNIQUE y `EnlaceFamilia.token` UNIQUE; seed con el comercio de la demo ya ACTIVO y 3–5 productos etiquetados `demo_data`
  - `shared/fixtures/pey/`: respuestas de `POST /codi/qr`, `/codi/pn`, `/payment-link/create` y los 3 webhooks, tomados de docs.pey.mx (CER-002 los reemplaza por los reales)
  - `api/src/index.ts` monta un router por archivo de `api/src/routes/` (placeholders `cobro.ts`, `webhooks.ts`, `pedidos.ts`, `comercios.ts`, `familia.ts`, `entrega.ts`); `GET /api/health` → 200
  - `web/src/App.tsx` enruta por prefijo a placeholders de `web/src/features/{comercio,compra,familia,landing}/index.tsx`, para que cada tarea edite solo su carpeta
  - Un solo Worker sirve `web/dist` como assets y la API; `npm run deploy` despliega a Cloudflare; el workflow de CI corre build + tests
  - Rubric: C3 Ejecución técnica · IDEA §5, §6
- **Tests:** health_endpoint_returns_ok, seed_has_active_demo_merchant_with_catalog
- **Verify:** `npm ci && npm run build && npm test --workspace api`
- **Next step:** `npm init -y` con `workspaces`, luego `npm create vite@latest web -- --template react-ts` y `npm create hono@latest api` (plantilla cloudflare-workers)

## CER-002 · Spike: primer cobro CoDi real en producción con pey

- **Type:** spike
- **Priority:** P0
- **Estimate:** 30min
- **Depends on:** None
- **Paths:** spikes/pey/, docs/spikes/pey.md
- **Freeze-Allowed:** no
- **Acceptance:**
  - Con la API key de producción (en `.env.local`, nunca en el repo) se crea un QR de $0.01 contra la cuenta CoDi del comercio (o la cuenta de prueba de pey, documentando su advertencia) y se paga desde un banco real
  - El webhook `codi.qr.payment_received` llega a un endpoint público y se guarda el payload crudo + headers (`webhook-id`, `webhook-timestamp`, `webhook-signature`) en `spikes/pey/captured/`
  - `docs/spikes/pey.md` anota: nombres exactos de headers, formato de firma, campos del payload, si `/codi/pn` funcionó con qué bancos (validación 2) y el plan B elegido
  - Rubric: C1 CoDi y API de pey (30 %) · IDEA §7, Puerta 0 validación 3
- **Test-First:** no (spike contra la API real; su salida son fixtures y decisiones)
- **Verify:** `test -s docs/spikes/pey.md && ls spikes/pey/captured/*.json`
- **Next step:** pedir/confirmar acceso a producción en el Portal de pey; `curl -X POST https://api.pey.mx/codi/qr` con `amount: 0.01`

## CER-003 · Design lock: dirección visual, shell y kit de UI

- **Type:** feature
- **Priority:** P0
- **Estimate:** 40min
- **Depends on:** CER-001
- **Paths:** web/DESIGN.md, web/src/index.css, web/src/lib/ui/, web/src/App.tsx, web/public/design-lock/
- **Freeze-Allowed:** no
- **Acceptance:**
  - Se ejecuta con `/uak-design-lock`; el humano elige la dirección entre capturas
  - Tokens de color y tipo; modo Fácil: botones ≥ 48 × 48 px, texto ampliable al 200 %, contraste ≥ 4.5:1
  - Componentes base en `web/src/lib/ui/` (Botón, Teclado numérico, Tarjeta de producto, Pantalla de confirmación verde)
  - Tres pantallas bloqueadas: cobro del comercio, compra en modo Fácil, pago de Familia
  - Rubric: C4 Experiencia y diseño · IDEA §0 (verde a pantalla completa al confirmar)
- **Test-First:** no (diseño; lo verifica la crítica de capturas)
- **Verify:** `test -s web/DESIGN.md && ls web/public/design-lock/screens/*-1280.png && bash .uak/bin/uak lint`
- **Next step:** `/uak-design-lock`

## CER-004 · Núcleo de pago: cobro QR, webhook validado y liberación

- **Type:** feature
- **Priority:** P0
- **Estimate:** 45min
- **Depends on:** CER-001
- **Uses contract:** CER-002
- **Reads:** shared/schemas.ts, api/src/db.ts
- **Paths:** api/src/payments/, api/src/routes/cobro.ts, api/src/routes/webhooks.ts, api/test/payments/
- **Freeze-Allowed:** no
- **Acceptance:**
  - Interfaz `PaymentProvider` (`crearSolicitud({via: qr|push|link})`, `verificarWebhook(rawBody, headers)`, `consultar(ref)`) con `PeyProvider` y un `FakeProvider` para pruebas
  - `POST /api/pedidos/{id}/cobro {via:"qr"}` llama a pey `POST /codi/qr` con `concept` = nombre del comercio (≤ 40), `expiration` ≥ 360, `numRef`, `bankAccountId`; guarda `SolicitudCobro`
  - `POST /api/webhooks/pey` verifica Standard Webhooks sobre el cuerpo crudo con Web Crypto y `PEY_WEBHOOK_SECRET`; registra todo en `EventoPago`; procesa `codi.qr.payment_received`, `codi.pn.payment_received` y `payment_link.status_updated`
  - El pedido pasa a PAGADO solo si la firma es válida, la referencia coincide y el monto es igual; si no, `resultado` = DUPLICADO / TARDIO / MONTO_DISTINTO
  - `GET /api/pedidos/{id}` devuelve el estado para el sondeo cada 2–3 s; al reabrir, concilia pendientes con `GET /transaction/{id}`
  - Rubric: C1 CoDi y API de pey · C3 Ejecución técnica · IDEA §5 pasos 1–6, criterios A1–A3
- **Tests:** rejects_invalid_signature_with_4xx_and_no_change, releases_order_on_valid_webhook, releases_once_when_webhook_id_repeats, does_not_release_when_amount_differs, marks_late_payment_after_expiration
- **Verify:** `npm test --workspace api -- test/payments`
- **Next step:** escribir `api/test/payments/webhook.test.ts` con los fixtures de `shared/fixtures/pey/` y `uak red CER-004`

## CER-005 · Pantalla del comercio: cobrar, aviso verde con voz y entregar

- **Type:** feature
- **Priority:** P0
- **Estimate:** 45min
- **Depends on:** CER-001, CER-003
- **Uses contract:** CER-004
- **Reads:** shared/schemas.ts, web/src/lib/ui/
- **Paths:** web/src/features/comercio/, api/src/routes/entrega.ts, api/test/entrega.test.ts, e2e/comercio.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - Teclado tipo calculadora → **Cobrar** crea el pedido (origen CALCULADORA) y el cobro QR; muestra QR + «Esperando pago» con Wake Lock (se vuelve a pedir en `visibilitychange`)
  - Sondea `GET /api/pedidos/{id}` cada 2–3 s; al quedar PAGADO: pantalla completa verde con el importe, `navigator.vibrate`, y voz es-MX «Pago recibido. Ochenta y cinco pesos. Puedes entregar el pedido» (audio desbloqueado con el toque en Cobrar)
  - Lista **Pedidos** pagados; **Entregado** llama `POST /api/pedidos/{id}/entrega` y registra `Entrega` aparte; un pedido no pagado no se puede entregar
  - Rubric: C1 · C4 · IDEA §4 pasos 1, 2 y 5 · Recipe: flow · Hero: pantalla verde con el importe
- **Tests:** speaks_amount_in_mexican_spanish_words, refuses_delivery_of_unpaid_order, records_delivery_separately_from_payment
- **Verify:** `npm test --workspace api -- test/entrega.test.ts && npm test --workspace web -- comercio && npx playwright test e2e/comercio.spec.ts`
- **Next step:** escribir `importeEnPalabras(8500) === "Ochenta y cinco pesos"` y su prueba

## CER-006 · Compra: catálogo, modo Express y modo Fácil

- **Type:** feature
- **Priority:** P0
- **Estimate:** 45min
- **Depends on:** CER-001, CER-003
- **Uses contract:** CER-004
- **Reads:** shared/schemas.ts, web/src/lib/ui/
- **Paths:** web/src/features/compra/, api/src/routes/comercios.ts, api/src/routes/pedidos.ts, api/test/pedidos.test.ts, e2e/compra.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - `GET /api/comercios/{slug}` devuelve el comercio y su catálogo activo
  - `POST /api/pedidos {items, modo, pagador}` calcula el importe en el servidor desde el catálogo; ignora cualquier total del cliente
  - Express: compra como invitado sin registro, con `token_comprador` para seguir el pedido, y cobro QR
  - Fácil, elegible desde la primera pantalla: una decisión por pantalla, botones ≥ 48 px, lee en voz el importe y el comercio; opción «Que lo pague alguien más» (pagador FAMILIAR)
  - Rubric: C2 Impacto · C4 · IDEA §4 paso 3 y P0-4 · Recipe: flow · Hero: el importe grande con su lectura en voz
- **Tests:** computes_amount_on_server_ignoring_client_total, rejects_unknown_or_inactive_product, lists_catalog_by_slug, guest_order_needs_no_account
- **Verify:** `npm test --workspace api -- test/pedidos.test.ts && npx playwright test e2e/compra.spec.ts`
- **Next step:** escribir `api/test/pedidos.test.ts` con un total del cliente falso de 1 centavo

## CER-007 · Familia: enlace privado y pago a distancia

- **Type:** feature
- **Priority:** P0
- **Estimate:** 45min
- **Depends on:** CER-001, CER-004
- **Uses contract:** CER-006
- **Reads:** shared/schemas.ts, api/src/payments/, web/src/lib/ui/
- **Paths:** api/src/routes/familia.ts, api/test/familia.test.ts, web/src/features/familia/, e2e/familia.spec.ts
- **Freeze-Allowed:** no
- **Acceptance:**
  - `POST /api/pedidos/{id}/familia` crea `EnlaceFamilia` con token aleatorio ≥ 128 bits que caduca en 24 h
  - `GET /api/familia/{token}` muestra comercio, productos e importe; si caducó, «Enlace caducado» y nunca la URL de pey
  - `POST /api/familia/{token}/pagar` crea el cobro solo entonces: plan A push `/codi/pn` al número de 10 dígitos (no se guarda completo), plan B link de pago, según `docs/spikes/pey.md`
  - Al pagarse (webhook de CER-004) la página muestra «Pagado ✓» y el comercio recibe el aviso
  - Rubric: C5 Originalidad · C1 · IDEA §4 pasos 3–4, §5 punto 8 · Recipe: detail · Hero: comercio, productos e importe antes de pagar
- **Tests:** creates_private_link_with_128_bit_token, shows_expired_and_hides_pey_url_after_24h, creates_pey_request_only_when_pay_is_pressed, does_not_store_full_phone_number
- **Verify:** `npm test --workspace api -- test/familia.test.ts && npx playwright test e2e/familia.spec.ts`
- **Next step:** escribir `api/test/familia.test.ts` con el `FakeProvider` de CER-004

## CER-008 · Landing y pantalla de cierre (prototipo de alta y plan del piloto)

- **Type:** feature
- **Priority:** P0
- **Estimate:** 35min
- **Depends on:** CER-001, CER-003
- **Reads:** web/src/lib/ui/
- **Paths:** web/src/features/landing/, web/public/shots/
- **Freeze-Allowed:** yes
- **Acceptance:**
  - Hecha con la skill `landing-story`: la línea de §1, la cifra 85.2 % con su fuente, el wow como captura real, tres pasos y un botón a la demo
  - Pantalla de cierre etiquetada «Prototipo»: alta del comerciante en 8 pasos y plan del piloto con métricas a medir, nunca resultados
  - Nada sugiere respaldo oficial de pey, Banxico ni organizadores
  - Rubric: C2 Impacto · C4 · IDEA §1, §4 paso 6, §10 · Recipe: detail · Hero: el celular verde de Doña Lupita
- **Test-First:** no (contenido y diseño; lo verifican build, design-lint y capturas)
- **Verify:** `npm --prefix web run build && bash .uak/bin/design-lint`
- **Next step:** cargar la skill `landing-story` con `IDEA.md`

## CER-009 · Demo y entrega: video, descripción e instrucciones

- **Type:** demo
- **Priority:** P0
- **Estimate:** 40min
- **Depends on:** CER-005
- **Paths:** docs/submission/
- **Freeze-Allowed:** yes
- **Acceptance:**
  - Video ≤ 3 min con un cobro CoDi real de punta a punta (guion de IDEA §4); versión de respaldo grabada en cuanto pase el primer cobro real
  - `docs/submission/descripcion.md` ≤ 500 palabras explicando el uso de la API de pey
  - `docs/submission/instrucciones.md` ≤ 1000 palabras, con URL de la Demo pública y credenciales de prueba si hay login
  - `docs/submission/componentes.md`: declaración de componentes previos y de terceros; lista de integrantes igual al Portal
  - Rubric: entregables obligatorios · IDEA §8
- **Test-First:** no (entregables de documentación y video)
- **Verify:** `test -s docs/submission/descripcion.md && test -s docs/submission/instrucciones.md && test -s docs/submission/componentes.md`
- **Next step:** `/uak-demo`
