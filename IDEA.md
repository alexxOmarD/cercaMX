# IDEA · Cerca

**Challenge:** construir una nueva experiencia de pago digital con CoDi y la API de Pey que se use de verdad. Para Cerca es un recorrido completo: el comprador hace un cobro, el sistema libera el pedido y queda registrada la entrega. En la hoja de ideas del hackatón, el camino más cercano es «Negocios que cobran y entregan» [Recommended] · **Event:** Hackatón México 2026, organizado por SpaceXAI, Pey y AI Builders México, con SEDECO y Utopía. Es en línea del 14 nov al 15 dic 2026, y los resultados salen el 19 dic 2026. Tags: [Decided] · [Recommended] · [To validate]. Every pitch number comes from §10 with a source. §4 → vertical tasks · §6 → contract · §7 → spikes · §8 → acceptance.

**Mode: hackathon** (no marathon) [Decided] · **Cierre duro:** 2026-12-15 a las 23:59, hora de la Ciudad de México (UTC−6). La postulación y la entrega cierran a la misma hora. Solo cuenta el sello del Portal y no se aceptan entregas tardías [Decided].

Fuente: «Cerca · Definición funcional v2 (ajustada)», de alexis, del 7 dic 2026, 13 páginas. Ese documento describe propuestas, no funciones ya hechas.

**Bloqueadores del día 0** (detalle en §7):
1. **Producción.** El proyecto tiene que generar un cobro CoDi real con la API de pey y reaccionar al resultado, todo en producción. El acceso a producción se pide en el Portal, se atiende por orden de llegada y no está garantizado antes del cierre.
2. **Puerta 0.** En el PDF del 7 dic, las 4 validaciones aparecen sin marcar como cerradas [To validate el estado real]. El documento pide no escribir código de producto hasta cerrarlas, y cada una tiene un plan B que conserva la demo. Como el cierre es hoy, la recomendación es darle una hora como máximo a la Puerta 0 y, si alguna no se cierra en ese tiempo, adoptar su plan B y seguir [Recommended; lo decide una persona].
3. **Cuenta CoDi del comercio de la demo.** Tiene que estar `ACTIVE`, y el alta con Banxico tarda hasta 5 días hábiles. Si no está lista, se puede usar la cuenta de prueba de pey, que se activa al instante. Pero lo que se le paga a esa cuenta no se devuelve, y el banco del pagador mostrará al titular de esa cuenta en lugar de a Doña Lupita. Eso hay que decirlo para no engañar a quien paga.
4. **Video y Demo.** Al cierre tiene que funcionar un video de 3 min o menos con un cobro CoDi completo, desde que se crea el mensaje de cobro hasta la reacción del sistema. También tiene que funcionar una Demo pública sin invitación, con credenciales de prueba si hay login.

---

## 0. Name and brand (fixed at T0)

Name: **Cerca** [Decided] · repo/domain: repo `cerca` [Recommended] · dominio: el del hosting en Cloudflare, con HTTPS [To validate] · tagline: **El comercio de siempre, para todas las generaciones.** (8 palabras) [Decided].
Renaming after T−50% needs a human uak decision.

Límite de las reglas [Decided]: el nombre, el logo y los textos no pueden sugerir un producto oficial de pey o de Banco de México, ni un respaldo de pey, Banxico, SpaceXAI, AI Builders México, SEDECO o los patrocinadores.

Look:
- 2–3 productos cuyo look quieran, más un color de marca: el PDF no trae mockups ni color de marca [To validate]. El equipo agrega links o capturas.
- Único requisito visual del documento [Decided]: cuando se confirma el pago, la pantalla completa se pone **verde** con el importe.
- Referencia de flujo, que no es referencia de look: `docs/flujo-cobro-entrega.png`, el diagrama de la p. 5 del PDF.

## 1. One line

Para comerciantes de mercados, tianguis y comercios de barrio de la CDMX, y para quienes les compran: el consumidor digital, la persona con barreras digitales y el familiar que ayuda a distancia. Viven en un país donde el 85.2 % de la gente paga principalmente en efectivo sus compras de hasta $500 (§10).

Con Cerca, el comerciante cobra con CoDi desde su propio celular, sin terminal y sin comisión. El pedido se libera solo cuando el servidor valida el pago. Un familiar puede pagar desde su propio banco sin compartir contraseñas, tarjetas ni accesos.

La diferencia está en dos frentes:
- **Frente a Mercado Pago o Clip:** Cerca no compite por usuarios. Se presenta como aliado de CoDi y DiMo, sin terminal ni comisión para el comerciante.
- **Frente a lo que se hace hoy para pagar por otra persona:** ya no hace falta compartir cuentas.

Ventaja sobre otros equipos: lo más cercano entre los ganadores publicados son dos proyectos.
- **Barrio** (2.º lugar en OpenAI DevDay Exchange) ya deja pedir por voz o texto en los negocios de la colonia y pagar con CoDi.
- **Coperacha** (3.º lugar en Cursor Hackatón) cobra colectas entre amigos con CoDi.

Varísimo, Transfiereme y Abarpay cubren cobros para comercios. Cerca se separa de todos ellos en cuatro cosas:
- **Familia:** pago delegado. Un familiar paga a distancia el pedido de otra persona, y esa persona lo recoge en el puesto sin tener cuenta.
- **Modo Fácil** desde la primera pantalla, no escondido en ajustes.
- **Compra sin registro.**
- **Un solo núcleo:** solo un webhook validado libera el pedido, y la entrega se registra aparte.

[To validate revisando las demos de esos proyectos]

## 2. Users

| Persona | Moment | Need | Flow step |
|---|---|---|---|
| Doña Lupita, comerciante tradicional de mercado o tianguis | Atiende el puesto con ruido y deja el celular en el mostrador | Cobrar sin terminal ni comisiones y saber con certeza cuándo entregar | 1, 2, 5 |
| Diego, consumidor digital y joven | Quiere pagar sin efectivo y rápido | Pagar con CoDi en segundos, sea con QR o comprando en modo Express como invitado | 2 |
| Don Manuel, persona con barreras digitales y adulto mayor | Arma su pedido, pero no puede o no quiere pagarlo él | Instrucciones claras, letra grande y voz; poder pedir que pague alguien más | 3 |
| La hija de Don Manuel, familiar que ayuda desde otra ciudad | Recibe un enlace privado | Ver comercio, productos e importe antes de pagar, y pagar desde su banco sin compartir accesos | 4 |
| Joven con poca experiencia (participa en la prueba de usabilidad) | Su primera compra digital | Comprar y pagar sin errores | prueba |
| Acompañante (P1, prototipo etiquetado) | Ayuda a alguien que dio su consentimiento | Acompañar sin autorizar pagos ni cambiar la cuenta que recibe el dinero | — |

## 3. Demo case

**Doña Lupita le cobra $85 a Diego con un QR CoDi real.** Su celular se pone verde, vibra y dice «Pago recibido. Ochenta y cinco pesos. Puedes entregar el pedido». Después, Don Manuel arma un pedido en modo Fácil y su hija lo paga desde otra ciudad. Doña Lupita entrega y marca «Entregado».

Es el guion que publica la propia definición v2 (pp. 12–13). La transacción se hace real en producción, en un comercio autorizado y ya activado, porque así lo exigen las reglas y la validación 3 de la Puerta 0 [Decided].

El resultado se conoce y se puede verificar:
1. Llega un webhook `codi.qr.payment_received` con `transactionId` y `amount = 85`.
2. El pedido pasa de Pendiente a Pagado solo después de que el servidor valida ese webhook.
3. La entrega queda registrada aparte.

Por qué este caso:
1. Son 3 personas y 3 rutas de compra (Express, Fácil y Familia) sobre un solo núcleo.
2. Muestra los dos diferenciadores principales, Familia y modo Fácil, además del aviso de pago robusto.
3. Cumple el mínimo de las reglas con dinero real: un cobro y luego la reacción del sistema.
4. Recomendación: que el pago de Familia también sea real, por push CoDi o por link de pago. Familia es el diferenciador principal, y las reglas no aceptan explícitamente simulaciones aunque lleven etiqueta [Recommended].

## 4. Demo flow (6 steps or fewer, 3 min or less; each step = one vertical task)

| # | User does | Sees on screen | API | Prio |
|---|---|---|---|---|
| 1 | Doña Lupita abre Cerca (el comercio de la demo ya está activado), teclea 85 como en una calculadora, revisa y pulsa **Cobrar** | Importe **$85.00** y el QR CoDi, con la pantalla «Esperando pago» encendida (Wake Lock) | `POST /api/pedidos` (calculadora: importe libre) + `POST /api/pedidos/{id}/cobro` `{via:"qr"}`; el servidor llama a pey `POST /codi/qr` | P0 |
| 2 | Diego escanea el QR y paga con CoDi desde su banco | **Wow:** la pantalla de Doña Lupita se pone **verde a pantalla completa** con el importe, vibra y la voz dice «Pago recibido. Ochenta y cinco pesos. Puedes entregar el pedido» (transacción real) | `POST /api/webhooks/pey` (`codi.qr.payment_received` validado) · `GET /api/pedidos/{id}` cada 2–3 s | P0 |
| 3 | Don Manuel abre el enlace del negocio, cambia a modo **Fácil**, arma su pedido con el catálogo precargado, escucha el importe y el nombre del comercio, y elige «Que lo pague alguien más» | Una decisión por pantalla, botones de 48 × 48 px y texto ampliable al 200 %; al final, un enlace privado para compartir | `GET /api/comercios/{slug}` · `POST /api/pedidos` `{items, modo:"facil", pagador:"familiar"}` (el importe se calcula en el servidor) · `POST /api/pedidos/{id}/familia` | P0 |
| 4 | Su hija abre el enlace en otra ciudad, revisa comercio, productos e importe, y paga desde su banco | Comercio, productos e importe; luego «Pagado ✓». Si el enlace ya caducó, ve «Enlace caducado» | `GET /api/familia/{token}` · `POST /api/familia/{token}/pagar`. Plan A: pey `POST /codi/pn` a su número de 10 dígitos. Plan B: pey `POST /payment-link/create` | P0 |
| 5 | Doña Lupita recibe el aviso, entrega a Don Manuel y marca **Entregado** | El aviso verde con voz y vibración, y luego **Pedidos**: el pedido pagado pasa a «Entregado» | `POST /api/webhooks/pey` (`codi.pn.payment_received` o `payment_link.status_updated`) · `POST /api/pedidos/{id}/entrega` | P0 |
| 6 | Cierre | Pantalla con el **prototipo del alta del comerciante** (8 pasos) y el **plan del piloto**, con la etiqueta «Prototipo». Muestra las métricas que se van a medir, nunca resultados | — (pantalla estática etiquetada) | P1 |

Wow in one sentence: el celular de Doña Lupita se pone verde, vibra y dice «Pago recibido. Ochenta y cinco pesos. Puedes entregar el pedido», y lo hace solo porque el servidor validó el webhook de pey. · seconds until the wow: **entre 25 y 30 s aproximadamente** (meta: 45 s o menos; hay que medirlo en producción) [To validate].

Plan B for steps that need network, mic or camera. Los pasos 1–5 dependen de pey, del banco y del webhook. La cámara es la del comprador, dentro de su app bancaria. La voz solo se usa para hablar, no se graba nada.
- **Validación 3: no se logra un cobro real de punta a punta.** La demo muestra la transacción real grabada, y todo lo demás se etiqueta como simulación.
- **Validación 2: CoDi push falla con algún banco.** Familia usa el link de pago hospedado de pey, con CoDi o tarjeta.
- **Validación 4: la voz no se oye.** El aviso visual a pantalla completa y la vibración pasan a ser la señal principal, y la voz queda como complemento.
- **Si la app se cerró**, al reabrirla se concilian los pagos y aparecen los pedidos por entregar.
- **Para una demo en vivo con el jurado**, de hasta 20 min, hay que tener dos teléfonos con una app bancaria con CoDi activo y saldo.

Cobertura de las 7 funciones P0. La regla de la plantilla es que cada paso sea una tarea vertical; P0-4 suma una tarea propia.

| P0 (PDF p. 7) | Paso o tarea |
|---|---|
| 1. Cobro CoDi real con QR y webhook validado | 1–2 |
| 2. Aviso de pago visual, con voz y vibración | 2, 5 |
| 3. Pedidos pagados y registro de entrega | 5 |
| 4. Compra como invitado en modo Express | **Tarea vertical aparte:** `GET /api/comercios/{slug}` + `POST /api/pedidos` `{modo:"express"}` + cobro. Comparte la pantalla de compra del paso 3 y se prueba con E2E; no sale en el video |
| 5. Modo Fácil en la pantalla de compra | 3 |
| 6. Familia con enlace de pago privado | 3–4 |
| 7. Catálogo precargado de un comercio (de 3 a 5 productos) | 3 |

Regla de recorte si se acaba el tiempo [Decided]: se protege primero el pago real, luego el aviso de pago, después Familia y al final el modo Fácil. Todo lo demás se simula y se etiqueta.

Orden de construcción, según los hitos del PDF:
1. Cerrar la Puerta 0 y tener el comercio de prueba activado.
2. Lograr el primer cobro real con webhook confirmado.
3. Que funcione el flujo completo: cobro → aviso → entrega.
4. Conectar Familia y modo Fácil al mismo flujo.
5. Congelar el código, correr las pruebas E2E y ensayar la demo dos veces. Conviene congelar al menos 2 h antes del cierre para grabar el video [Recommended].

Guion del video, de 3:00 como máximo [Recommended]:
- **0:00–0:35:** pasos 1–2. El wow llega alrededor de 0:30.
- **0:35–1:45:** pasos 3–5 (Familia).
- **1:45–2:20:** paso 6 y el porqué, con las cifras de §10.
- **2:20–3:00:** el pitch y el cierre con «Cerca. El comercio de siempre, para todas las generaciones.»

## 5. Technical core

Method: un solo núcleo para las tres rutas (Express, Fácil y Familia): pedido → solicitud CoDi → webhook validado → liberación → entrega. Las referencias son la documentación de pey y Standard Webhooks (§10); el diagrama está en el Anexo A.6.

1. **Pedido.** El servidor calcula y valida el importe a partir del catálogo; el cliente nunca lo fija. En el cobro tipo calculadora, el comercio autenticado teclea el importe libre.
2. **Solicitud CoDi desde el servidor.** Todo pasa por una capa `PaymentProvider` que expone tres operaciones:
   - `crearSolicitud({via: qr|push|link, importe, ...})`
   - `verificarWebhook(rawBody, headers)`
   - `consultar(ref)`

   La implementación inicial es `PeyProvider`. Si la Puerta 0 falla, se puede cambiar a la API CoDi de un banco.
   - **QR:** se manda `concept` con el nombre del comercio para no engañar al pagador (40 caracteres o menos), `expiration` de 360 s o más, `numRef` de 1 a 7 dígitos y `bankAccountId` del comercio.
   - **Push:** se manda `phoneNumber` de 10 dígitos, con `expiration` mínima de 360 s.
   - **Link:** se manda `successUrl` y `backUrl` con HTTPS y `clientReferenceId` igual al id del pedido. El link no tiene vigencia ni `bankAccountId`, así que el dinero cae en la cuenta ligada a la API key.
3. **Webhook validado.** La firma Standard Webhooks se verifica sobre el **cuerpo crudo** con el secreto `whsec_…`, que va en una variable de entorno; en Workers se usa Web Crypto. Hay idempotencia por `webhook-id` y por `transactionId`. Todo evento queda en la tabla `EventoPago` para conciliar y auditar.
4. **Liberación.** El pedido pasa de PENDIENTE a PAGADO solo si se cumplen tres condiciones:
   - el webhook es válido;
   - la referencia coincide con la solicitud (`codiQrId`, el `transactionId` del push o `paymentLinkId`);
   - el monto es igual al importe del pedido.
   El audio y el aviso **solo** se disparan después de esa validación, nunca porque el cliente diga que ya pagó.
5. **Pendiente, expiración y nuevo intento.** Si no llega el pago o la solicitud expira, el pedido sigue Pendiente y no se libera. Se puede crear un nuevo intento.
6. **Conciliación de pagos duplicados o tardíos.** Pueden aparecer tres casos:
   - un QR vigente pagado más de una vez;
   - un pago que llega después de la expiración;
   - un pago que llega después de que caducó el enlace de Familia.

   Cada caso se registra, se marca y se concilia. Al reabrir la app se consulta `GET /transaction/{id}` o `GET /payment-link/{id}` para los pendientes.
7. **Tiempo real.** Mientras hay un cobro pendiente, la app consulta cada 2–3 s; es más simple que WebSockets.
8. **Enlace de Familia.** Lleva un token aleatorio de 128 bits o más, es privado y caduca en 24 h [Recommended; To validate]. El push o el link de pey se crea solo cuando el familiar pulsa «Pagar» con un enlace todavía vigente. Al caducar, la URL de pey no se vuelve a mostrar.

The LLM does not produce the key number: el importe se calcula en el servidor a partir del catálogo o del monto que teclea el comercio. La confirmación sale solo del webhook validado de pey, o de su API al conciliar. La voz es una plantilla fija con el importe convertido a palabras en español de México, por ejemplo «Ochenta y cinco pesos», o «… con cincuenta centavos» si hay centavos. No hay ningún LLM en el camino del dinero. El catálogo con IA y el asistente multilingüe son P2 y quedan fuera.

Honest validation: no hay modelo ni dataset, así que no aplica top-k. La validación tiene tres partes:
- **Técnica.** Prueba E2E con Playwright del flujo cobro → webhook → liberación → entrega. Se usan payloads reales sacados de «Webhook Logs» en el portal de pey. Las métricas y sus metas son:

  | Métrica | Meta |
  |---|---|
  | Pedidos liberados por error al reenviar el mismo evento | 0 |
  | Firmas alteradas que se rechazan | 100 % |
  | Pagos tardíos y duplicados | Todos conciliados |
  | Latencia p95 entre el webhook y el aviso | Se mide y se reporta |
- **Usabilidad durante el hackatón.** Se prueba con 5 perfiles, siempre con su consentimiento; las tareas y lo que se mide están en el Anexo A.10. Una muestra pequeña da evidencia de usabilidad, no representatividad estadística.
- **Piloto, después del hackatón.** De 5 a 10 comercios durante 4 a 6 semanas. Los umbrales se fijan antes de arrancar. En la demo se muestra lo que *se va a medir*, nunca resultados: las reglas descalifican métricas o alianzas falsas.

Stack [Decided, PDF p. 6]:
- PWA con React y TypeScript. Usa Wake Lock y vibración de respaldo, y no carga más de 200 KB al inicio ni librerías pesadas.
- Backend en Hono sobre Cloudflare Workers.
- Base de datos Cloudflare D1, con una tabla de eventos de pago.
- Pagos con pey y CoDi detrás de la capa `PaymentProvider`.
- Consulta cada 2–3 s para el tiempo real.
- Web Speech API para la síntesis de voz; el dictado de importes es P1.
- Pruebas con Vitest y Playwright.

Montos en centavos enteros, y el «día» se cuenta en America/Mexico_City [Recommended].

Controles imprescindibles [Decided]:
- Los importes se calculan y se validan en el servidor.
- Se verifica que cada webhook sea auténtico, con idempotencia por transacción.
- Se concilian los pagos duplicados o tardíos.
- Los enlaces de Familia son privados y caducan.
- Los secretos quedan fuera del repositorio, los datos se minimizan y la ubicación es voluntaria.
- Cerca no guarda fondos ni contraseñas bancarias.

## 6. Data (contract in app/schemas/)

| Entity | Key fields | Source (license) |
|---|---|---|
| `Comercio` | `id` · `nombre` · `slug` (para el enlace permanente) · `zona` y `horario`, ambos voluntarios (forman la identidad comercial portátil) · `estado_activacion` ∈ {PENDIENTE, ACTIVO} · `pey_bank_account_id` (su propia cuenta CoDi, en estado `ACTIVE`) · `creado_en` | Alta hecha por el titular, con su consentimiento. En la demo, el comercio ya llega activado |
| `Producto` | `id` · `comercio_id` · `nombre` · `precio_centavos` · `foto_url` (opcional) · `activo` | Precargado: de 3 a 5 productos del comercio de la demo [To validate cuáles] |
| `Pedido` | `id` · `comercio_id` · `items[]` (`producto_id`, `cantidad`, `precio_unit_centavos`) · `importe_centavos` (calculado en el servidor) · `origen` ∈ {CALCULADORA, COMPRA} · `modo` ∈ {EXPRESS, FACIL} · `pagador` ∈ {COMPRADOR, FAMILIAR} · `estado` ∈ {PENDIENTE, PAGADO, ENTREGADO} · `token_comprador` (para seguir el pedido como invitado) · `creado_en` · `pagado_en` · `entregado_en` | Lo genera Cerca a partir de lo que captura el usuario |
| `SolicitudCobro` | `id` · `pedido_id` · `via` ∈ {QR, PUSH, LINK} · `provider` (`pey`) · `provider_ref` (`codiQrId`, el `transactionId` o `codiId` del push, o `paymentLinkId`) · `qr_string` o `url` · `expira_en` · `estado` ∈ {ABIERTA, PAGADA, EXPIRADA} | API de pey (términos de pey) |
| `EventoPago` | `webhook_id` UNIQUE · `tipo` ∈ {`codi.qr.payment_received`, `codi.pn.payment_received`, `payment_link.status_updated`} · `transaction_id` · `provider_ref` · `monto_centavos` · `payment_method` ∈ {CODI, CARD} · `date_paid` · `firma_valida` · `resultado` ∈ {APLICADO, DUPLICADO, TARDIO, MONTO_DISTINTO} · `recibido_en` · `procesado_en` | Webhooks de pey (Standard Webhooks). Sirve para conciliar y auditar |
| `EnlaceFamilia` | `token` UNIQUE (128 bits o más) · `pedido_id` · `caduca_en` · `abierto_en` · `pagado_en` · `revocado` | Lo genera Cerca. El teléfono del familiar se usa solo para el push y no se guarda completo [Recommended] |
| `Entrega` | `pedido_id` · `entregado_en` · `marcado_por` (el comercio) | Lo registra Cerca |
| `Perfil` (registro progresivo) | La intención elegida al entrar: comprar (sin registro), vender (con verificación y activación bancaria del titular) o ayudar | Captura del usuario, con su consentimiento |
| `Acompanante` (P1, prototipo) | `persona_id` · `acompanante_id` · `permisos` (nunca autoriza pagos ni cambia la cuenta receptora) · `consentimiento_en` | Captura del usuario, con su consentimiento |
| `demo_data` | El comercio de la demo ya activado, el catálogo de 3 a 5 productos y el prototipo del alta (8 pasos), todo etiquetado | Preparado por el equipo y etiquetado |

## 7. AI and external APIs (each = a 30-min spike + a recorded fallback)

| Use | Model/API [To validate] | Key owner | Fallback |
|---|---|---|---|
| Cobro con QR CoDi | pey `POST https://api.pey.mx/codi/qr` con `Authorization: Bearer <API key>`. Campos: `amount` (0 o más; 0 deja el monto abierto), `concept` (40 caracteres o menos), `expiration` en segundos (0 = no vence; si se pone, 360 como mínimo), `numRef` (1 a 7 dígitos), `generateImage`, `bankAccountId` y `metadata`. Responde `201` con `id` (el IDC), `qrString` y `qrImage` | Pagos | Transacción real grabada + fixture de la respuesta |
| Pago remoto de Familia, plan A | pey `POST /codi/pn`. Campos: `amount` (más de 0 y hasta 1,000,000), `phoneNumber` (10 dígitos), `concept`, `expiration` (360 s como mínimo y por defecto), `numRef`, `bankAccountId` y `metadata`. Responde con `transactionId` y `codiId`, y dispara el webhook `codi.pn.payment_received`. Validación 2: probarlo con 3 bancos del equipo o más | Familia y QA | Plan B: link de pago |
| Pago remoto de Familia, plan B | pey `POST /payment-link/create`. Campos: `amount`, `successUrl` y `backUrl` (HTTPS), `clientReferenceId`, `metadata` e `isMultiplePayments: false`. Responde con `id` y `url` hacia un checkout hospedado (CoDi o tarjeta; la tarjeta exige una cuenta `stripe`, con costo [To validate]). Dispara el webhook `payment_link.status_updated`. **No tiene vigencia ni `bankAccountId`**, así que el dinero va a la cuenta ligada a la API key, que debe ser la del comercio | Familia y QA | Video grabado + simulación etiquetada (último recurso) |
| Confirmación (webhooks) | Standard Webhooks, con `webhook-id` como llave de idempotencia y verificación sobre el cuerpo crudo. Los logs están en el portal, en «Webhook Logs». Los nombres exactos de la firma y la marca de tiempo están [To validate] | Pagos | Payloads reales de los logs como fixtures |
| Varios comercios (validación 1) | Técnicamente, `bankAccountId` manda el pago de un QR o un push a una cuenta registrada (`POST /bank-account`; la activación tarda hasta 5 días hábiles; webhook «Bank Account Updated»). Pero el link de pago no permite elegir la cuenta. En lo normativo, las reglas prohíben concentrar pagos de terceros en una cuenta propia y ofrecer la API como servicio propio a terceros. Por eso hace falta la **confirmación por escrito de pey** | Pagos / Representante | El MVP opera con un solo comercio, y el crecimiento queda condicionado a otro proveedor (`PaymentProvider`) |
| Conciliación y respaldo | pey `GET /transaction/{id}`, que regresa `status` PENDING o PAID, `paymentMethod` CODI o CARD, y `payableType` PAYMENT_LINK, API_CODI_QR o API_CODI_PN. También `GET /payment-link/{id}`, que regresa PENDING, PROCESSING, PAID o PARTIAL | Pagos | Conciliación manual desde el portal |
| Cambios en la API | El PDF pide volver a leer la especificación y el changelog antes de integrar. En la búsqueda del 15 dic no apareció un changelog público en docs.pey.mx [To validate en el portal] | Pagos | Fijar el comportamiento con pruebas contra respuestas grabadas |
| Aviso de pago | Pantalla completa en verde + `navigator.vibrate` + Web Speech API `speechSynthesis` en es-MX con volumen máximo + Wake Lock (`navigator.wakeLock`, que se vuelve a pedir en `visibilitychange`). El audio se desbloquea con el toque en «Cobrar». Validación 4: probarlo en un puesto real, con la pantalla bloqueada y desbloqueada | Comercio | El aviso visual y la vibración como señal principal; en el piloto, una app nativa ligera o un aviso dedicado |
| Lectura en voz en el modo Fácil | `speechSynthesis` lee el importe y el comercio antes de pagar | Compra e inclusión | Texto grande y alto contraste |
| (P1) Dictado de importes | Web Speech API (reconocimiento) | — | Teclado tipo calculadora |
| (P2) Catálogo con IA y asistente multilingüe | Fuera de alcance | — | — |

Quién tiene las credenciales: un adulto, que debe ser el Representante, porque las reglas no dejan que un menor tenga credenciales de la API [Decided].

## 8. Rubric → evidence

Cada criterio se califica de 1 a 10 y el resultado es un promedio ponderado.

| Official criterion | Weight | Step/artifact that proves it |
|---|---|---|
| Uso de CoDi y de la API de pey | 30 % | Pasos 1–2 y 4–5 en producción, que usan tres tipos de mensaje de cobro: QR, push y link. El video de 3 min o menos va desde que se crea el cobro hasta la liberación y la entrega. El webhook es validado y tiene idempotencia. La descripción de 500 palabras o menos explica el uso de la API |
| Impacto y relevancia | 25 % | Las personas de §2. Las cifras de §10: 85.2 % de pagos en efectivo, la Ley vigente desde el 5 nov y las barreras de los micro y pequeños comercios. Las pruebas de usabilidad con sus resultados reales. El plan del piloto, presentado como plan y no como resultado |
| Ejecución técnica | 15 % | E2E con Playwright, pruebas con Vitest y CI en verde. Los controles de §5. `PaymentProvider`. JS inicial de menos de 200 KB. La Demo pública estable al cierre |
| Experiencia y diseño | 15 % | El modo Fácil cumple como meta de diseño WCAG 2.2 AA (no es una certificación): una decisión por pantalla, 48 × 48 px, 200 % de texto, contraste de 4.5:1 y voz. Además, el modo Express, la compra sin registro y el aviso robusto |
| Originalidad | 15 % | Familia como pago delegado sin compartir accesos, el modo Fácil desde la primera pantalla y la liberación del pedido solo con un webhook validado. La comparación contra Barrio y Coperacha está en §1 |

Desempates oficiales: primero gana el mayor puntaje en CoDi y API; si sigue el empate, el mayor impacto.

Entregables obligatorios. Si falta uno, o si la Demo o el video no funcionan al cierre, el proyecto no se evalúa [Decided]:
- La descripción, de 500 palabras o menos, que diga cómo se usa la API de pey.
- La Demo pública sin invitación, con credenciales de prueba si hay login.
- El video, de 3 min o menos, con un cobro CoDi completo.
- La declaración de componentes previos y de terceros.
- Las instrucciones de prueba, de 1000 palabras o menos.
- La lista final de integrantes, igual a la del Portal.
- El repositorio es opcional.

La Demo, el video y el repositorio tienen que seguir accesibles al menos hasta el 19 dic 2026; se recomienda mantenerlos hasta el 31 ene 2027.

Criterios de aceptación técnicos (cada uno es una prueba) [Recommended]:
- **A1** Un webhook con firma inválida se responde con 4xx y no cambia nada.
- **A2** Un webhook válido libera el pedido y responde 2xx en menos de 1 s.
- **A3** Si se reenvía el mismo `webhook-id` o `transactionId`, el pedido se libera una sola vez.
- **A4** Si llega un pago con monto distinto, o un pago sobre una solicitud vencida o sobre un enlace de Familia caducado, se registra en `EventoPago` y se marca para conciliar, sin liberar el pedido automáticamente.
- **A5** La voz, el aviso y la vibración nunca se disparan desde el cliente sin que el servidor haya confirmado.
- **A6** El aviso a pantalla completa aparece en 3 s o menos después de validar el webhook (p95).
- **A7** Al reabrir la app, los pedidos pagados y sin entregar aparecen ya conciliados.
- **A8** Si el cliente manipula precios o importes en la petición, el servidor los ignora.
- **A9** Un enlace de Familia caducado o revocado no permite pagar. El token no se puede adivinar y la página no muestra datos personales del beneficiario.
- **A10** Modo Fácil: axe-core no encuentra violaciones graves ni críticas, los objetivos táctiles miden 48 × 48 px o más, el texto se amplía al 200 % sin perder contenido y el contraste es de 4.5:1 o más.
- **A11** La carga inicial pesa menos de 200 KB.
- **A12** La E2E con Playwright cubre cobro → webhook → liberación → entrega.
- **A13** Los secretos nunca aparecen en el bundle ni en el repo; un escaneo en CI lo revisa.

## 9. Scope

Out [Decided]:
- Lo P2 / Futuro:
  - el mapa de la CDMX y la búsqueda
  - la red de confianza persistente
  - el catálogo con IA
  - el programa de embajadores
  - el asistente multilingüe
- Comunidad como módulo: ahora es solo el mecanismo de crecimiento.
- La custodia de fondos y las contraseñas bancarias.
- Competir uno a uno con Mercado Pago.

Lo P1 se hace solo si queda tiempo:
- el alta funcional del comerciante
- Mis ventas
- compartir el negocio con un QR impreso
- la ayuda contextual
- la recomendación por enlace
- los pedidos anticipados
- el dictado de importes
- la práctica simulada

Simulated with demo_data, siempre con etiqueta:
- el recorrido de alta del comerciante, de 8 pasos;
- el acompañante con permisos;
- la pantalla de cierre con el plan del piloto, que muestra las métricas que se van a medir y no resultados;
- todo lo que la regla de recorte mande simular.

El cobro CoDi **nunca** se simula. Las reglas no aceptan una integración decorativa, simulada o solo prometida, y no aceptan explícitamente simulaciones aunque lleven etiqueta.

UI language: español de la CDMX. El modo Fácil usa voz es-MX y lenguaje sin jerga [Decided].

Ethics/data:
- **Consentimiento:** las pruebas con personas solo se hacen con su consentimiento. Una muestra pequeña es evidencia de usabilidad, no representatividad.
- **Cuentas y dinero:**
  - No se guardan fondos, contraseñas, tarjetas ni accesos bancarios.
  - Cada comercio cobra en su propia cuenta; las reglas prohíben las cuentas concentradoras.
  - No se ofrece la API como servicio propio a terceros sin la confirmación por escrito de pey.
- **Datos:** se minimizan y la ubicación es voluntaria. Los enlaces de Familia son privados y caducan.
- **Acompañante:** nunca autoriza pagos ni cambia la cuenta receptora.
- **Pagador:** el concepto del cobro nombra al comercio, para no engañar a quien paga.
- **Afirmaciones del pitch:** tienen que ser reales y verificables.
  - Las hipótesis de negocio se presentan como hipótesis, no como proyecciones.
  - El «aliado» se presenta como algo que se busca, no como algo que ya existe.
  - Dos frases están [To validate] antes de decirlas en voz alta: «por ley, SPEI y CoDi no cobran comisiones» y «el pago familiar que CoDi y DiMo todavía no tienen».

## 10. Citable facts (verified on 2026-12-15)

| Fact | Source URL |
|---|---|
| La Ley de Economía Digital para Pagos Digitales y Electrónicos se publicó en el DOF el 4 nov 2026 (edición vespertina) y está vigente desde el 5 nov 2026 | https://www.diputados.gob.mx/LeyesBiblio/ref/ledpde/LEDPDE_orig_04nov26.pdf · https://idconline.mx/corporativo/2026/11/05/ley-de-economia-digital-entra-en-vigor-que-sigue-para-negocios-y-consumidores |
| La ley no obliga a todos los comercios: los proveedores privados «podrán» implementar pagos digitales (art. 11). Hacienda define los sectores estratégicos donde el pago digital podría ser la única opción | https://idconline.mx/corporativo/2026/11/05/ley-de-economia-digital-entra-en-vigor-que-sigue-para-negocios-y-consumidores · https://vanguardia.com.mx/opinion/pagos-digitales-la-ley-que-nacio-en-obra-negra-FF24744562 |
| El 85.2 % de la población usa principalmente efectivo en compras de hasta $500 (ENIF 2024; en 2021 era 90.1 %). Es el punto de partida que cita la propia ley | https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/enif/ENIF2024_CP.pdf · https://www.xataka.com.mx/otros-1/crecen-pagos-digitales-85-compras-menores-a-500-pesos-mexico-siguen-efectivo · https://www.noticiasgobierno.com/ley-economia-digital-dof-entra-en-vigor/ |
| Según el titular de la Agencia de Transformación Digital, los pagos por SPEI y CoDi no cobran comisión ni al comprador ni al comercio. Que sea **«por ley»** está [To validate]: las fuentes lo atribuyen al Gobierno y una nota recomienda confirmarlo con cada banco | https://www.poresto.com/mexico/2026/9/24/ley-de-economia-digital-gobierno-plantea-pagos-con-codi-sin-comisiones-y-cuentas-de-hasta-135-mil-pesos.html · https://marketing4ecommerce.mx/ley-de-economia-digital-pagos-electronicos-que-cambia/ |
| El Gobierno prevé que al menos el 50 % de las operaciones sean pagos digitales hacia 2027 | https://grupoanimal.mx/economia/ley-economia-digital-50-pagos-digitales-2027 |
| Las barreras para que los micro y pequeños comercios digitalicen sus cobros son las comisiones (35 %), la conectividad (20.7 %) y la preferencia por el efectivo (17.4 %), según Financiera para el Bienestar | https://www.publimetro.com.mx/noticias/2026/09/30/ley-de-economia-digital-comisiones-de-hasta-60-mil-al-ano-para-mipymes/ |
| Según los organizadores, CoDi cobra y paga al instante entre cuentas, sin comisión por transacción, y las nuevas reglas nacionales empiezan el 14 dic | https://hackatonmexico.com/ |
| Por ahora, la API de pey no cuesta nada: no hay cuota de alta, mensualidad ni cargo por solicitud | https://docs.pey.mx/en/ |
| pey ofrece QR (`POST /codi/qr`), push a un teléfono de 10 dígitos (`POST /codi/pn`, vigencia mínima de 360 s) y link de pago (`POST /payment-link/create`, sin vigencia ni `bankAccountId`) | https://docs.pey.mx/openapi.json |
| En pey, `bankAccountId` manda el pago de un QR o un push a una cuenta CoDi registrada. Registrar una cuenta tarda hasta 5 días hábiles. Hay una cuenta de prueba (CLABE `012180015826225713`) que se activa al instante, pero lo que se le paga no se devuelve. pey recomienda probar en producción con $0.01 | https://docs.pey.mx/docs/tutorials/getting-started/create-an-api-key/ |
| pey firma sus webhooks con Standard Webhooks. `webhook-id` sirve como llave de idempotencia y la firma se verifica con el cuerpo crudo | https://docs.pey.mx/docs/webhooks/introduction/ |
| pey tiene tres eventos de pago: `codi.qr.payment_received`, `codi.pn.payment_received` y `payment_link.status_updated` (este último con estado paid, pending o processing) | https://docs.pey.mx/docs/webhooks/codi/qr/ · https://docs.pey.mx/docs/webhooks/codi/pn/ · https://docs.pey.mx/docs/webhooks/payment-link/status-update/ |
| Reglas del hackatón: el cierre es el 15 dic 2026 a las 23:59 (CDMX) y la integración tiene que estar en producción. Los criterios pesan 30/25/15/15/15. Están prohibidas las cuentas concentradoras, revender la API y las métricas, usuarios o alianzas falsas. Los puntos de venta, sistemas de gestión, e-commerce y herramientas de conciliación sí están permitidos | https://hackatonmexico.com/reglas |
| Ganadores previos: Barrio (pedidos por voz o texto en los negocios de la colonia, con pago CoDi), Coperacha (colectas con CoDi), Varísimo, Transfiereme, Abarpay y Nonco | https://hackatonmexico.com/ |

---

## Anexo A — Definición funcional completa (fuente: PDF «Cerca · Definición funcional v2 (ajustada)», 7 dic 2026, alexis)

> Este anexo es contexto y no genera tareas: el alcance lo deciden §4 y §9. La única imagen del PDF está en `docs/flujo-cobro-entrega.png`.

### A.1 Resumen ejecutivo y cambios desde la v1 (PDF p. 1)
Para el hackatón, Cerca entrega un solo flujo real que se puede demostrar: un cobro CoDi confirmado libera un pedido y deja registrada su entrega. Lo usan tres personas distintas: el comerciante, el comprador y el familiar que paga a distancia.

Se conservan las funciones que diferencian al producto:
- el pago por otra persona
- el modo Fácil
- la confirmación audible
- la compra sin registro

Contexto: la Ley de Economía Digital para Pagos Digitales y Electrónicos está vigente desde el 5 de noviembre de 2026; se verificó en §10. Cerca se presenta como la herramienta que convierte esa ley en uso real en mercados, tianguis y comercios de barrio. El documento sigue describiendo propuestas, no funciones ya construidas.

| Tema | Versión 1 | Versión 2 |
|---|---|---|
| Estructura | 5 módulos: Comercio, Express, Fácil, Familia y Comunidad | 3 experiencias: Comercio, Compra (en modo Express o Fácil) y Familia. Comunidad deja de ser módulo y pasa a ser el mecanismo de crecimiento |
| Validaciones | Pendientes, al final del documento | La Puerta 0 es obligatoria antes de escribir código |
| P0 | Unas 13 funciones | 7 funciones núcleo; el resto pasa a P1 o se simula con etiqueta |
| Voz | Web Speech API, sin plan B | Voz + vibración + pantalla activa (Wake Lock) + aviso visual a pantalla completa |
| Negocio | Excluido | La alianza con bancos o con el gobierno es la hipótesis principal, y la suscripción del comercio es un complemento |
| Piloto | Un comercio, sin métricas de negocio | De 5 a 10 comercios durante 4 a 6 semanas, con métricas de adopción y retención |

### A.2 Problema y estructura del producto (PDF p. 2)
En la Ciudad de México conviven personas que pagan todo con el celular y comerciantes y compradores que todavía enfrentan barreras digitales. Cerca los conecta en una sola experiencia de compra que se adapta a cada persona.

Son tres experiencias sobre un mismo núcleo:
- **Comercio:** cobrar, ver los pedidos pagados, registrar la entrega y compartir el enlace del negocio.
- **Compra:** una sola pantalla de compra con dos modos. Express es el rápido y Fácil es el guiado, con voz y letra grande. Fácil está disponible para cualquier edad.
- **Familia:** el comprador manda un enlace privado y el familiar paga desde su propio banco.

**Comunidad** ya no es un módulo, sino el mecanismo de crecimiento: recomendar un negocio y acompañar a alguien con su consentimiento. Mantiene los mismos límites de la v1: el acompañante nunca autoriza pagos ni cambia la cuenta que recibe el dinero.

| Perfil | Necesidad | Experiencia de Cerca |
|---|---|---|
| Comerciante tradicional | Cobrar sin terminal ni comisiones y saber cuándo entregar | Comercio |
| Consumidor digital | Comprar rápido y sin efectivo | Compra en modo Express |
| Persona con barreras digitales | Instrucciones claras, letra grande y voz | Compra en modo Fácil |
| Familiar que ayuda | Pagar una compra a distancia sin compartir accesos | Familia |

### A.3 Puerta 0: validaciones antes de construir (PDF pp. 2–3)
No se escribe código de producto hasta responder estas cuatro preguntas. Cada una tiene un plan B que conserva la demo.

| # | Validación | Cómo se cierra | Si la respuesta es «no» |
|---|---|---|---|
| 1 | ¿pey permite operar varios comercios desde una sola plataforma? | Con confirmación por escrito de pey y revisando docs.pey.mx (una API key por comercio o una cuenta maestra) | El MVP opera con un solo comercio, y el crecimiento queda condicionado a otro proveedor, por ejemplo la API CoDi de un banco |
| 2 | ¿El pago remoto de Familia funciona con los bancos más usados? | Probando el enlace de pago y el CoDi push con al menos 3 bancos del equipo | Familia usa el enlace de pago hospedado de pey (CoDi o tarjeta) en lugar del CoDi push |
| 3 | ¿Se puede cerrar una transacción real de punta a punta? | Con un cobro real y webhook validado en un comercio autorizado | La demo muestra la transacción real grabada, y el resto se etiqueta como simulación |
| 4 | ¿El aviso de voz suena en un Android de gama baja con ruido? | Probándolo en un puesto real, con la pantalla bloqueada y desbloqueada | Se refuerzan el aviso visual y la vibración, y la voz queda como complemento |

Estado según el PDF del 7 dic: las cuatro casillas, de «Validación 1 cerrada» a «Validación 4 cerrada», están **sin marcar** [To validate el estado actual].

La API de pey es joven y cambia, así que antes de integrar hay que volver a leer su especificación y su changelog. Lo verificado el 15 dic está en §7 y §10.

### A.4 Experiencia Comercio (PDF pp. 3–4)
El comerciante cobra como si usara una calculadora, ve qué pedidos ya están pagados y registra la entrega. No necesita terminal.

| Pantalla | Acción | Prioridad |
|---|---|---|
| Cobrar | Teclear el importe, revisarlo y generar la solicitud CoDi (QR o push) | P0 |
| Pedidos | Ver los pedidos pagados y marcarlos como entregados | P0 |
| Aviso de pago | Pantalla completa + voz + vibración cuando se confirma el pago | P0 |
| Mis productos | Catálogo básico: nombre, precio y foto opcional | P0 mínimo: de 3 a 5 productos precargados |
| Compartir negocio | Enlace permanente y QR impreso | P1 |
| Mis ventas | Total del día y lista de pagos confirmados | P1 |
| Necesito ayuda | Instrucciones según la pantalla en la que está | P1 |

La identidad comercial portátil sigue siendo un dato del perfil: incluye la zona y el horario, y los dos son voluntarios. El mapa y la búsqueda pasan a P2.

### A.5 Experiencias Compra y Familia, y registro progresivo (PDF pp. 4–5)
**Compra (modos Express y Fácil).** Es una sola pantalla de compra con un interruptor de modo. Los dos modos comparten el pedido, el importe y el pago.
- **Express:** catálogo, carrito y pago en el menor número de toques posible, comprando como invitado.
- **Fácil:**
  - una decisión por pantalla;
  - botones de 48 × 48 px;
  - texto que se puede ampliar al 200 %;
  - contraste de 4.5:1;
  - el importe y el comercio se leen en voz antes de pagar.

  La meta de diseño es WCAG 2.2 AA, sin que eso sea una certificación.

**Familia.** El comprador arma el pedido y elige «Que lo pague alguien más». Cerca genera un enlace privado que caduca. El familiar ve el comercio, los productos y el importe, y paga desde su propio banco. El comercio recibe la confirmación y entrega al beneficiario, que no necesita cuenta en Cerca. No se comparten contraseñas, tarjetas ni accesos bancarios.

En la presentación, Familia se posiciona como el pago familiar que CoDi y DiMo todavía no tienen. Es un modelo de pago delegado que ya funciona en otros países y que en México no existe de forma nativa. Es el principal diferenciador de Cerca. Esta afirmación está [To validate] antes de decirla, porque las reglas exigen que lo que se afirma sea verificable.

**Registro progresivo.** Al entrar, la bienvenida pregunta si la persona quiere comprar, vender o ayudar.
- Comprar no exige registro.
- Vender exige verificación y que el titular haga la activación bancaria.
- En el hackatón, el comercio de la demo llega ya activado, y el recorrido de alta se muestra como prototipo etiquetado.

### A.6 Del cobro a la entrega y aviso de pago robusto (PDF p. 5)
Express, Fácil y Familia terminan en el mismo núcleo: pey + CoDi, autorización en el banco, webhook validado, liberación del pedido y, por separado, registro de la entrega. El pedido solo se libera cuando el servidor valida el webhook; mientras tanto aparece como Pendiente.

```mermaid
flowchart LR
  E[Express] --> P
  F[Fácil] --> P
  FA[Familia] --> P
  P[Pedido creado<br/>importe y comercio] --> S[Solicitud CoDi<br/>QR o push, desde el servidor]
  S -- el cliente autoriza en su banco --> W{¿Webhook validado?}
  W -- sí --> C[Pago confirmado<br/>aviso visual, voz y vibración]
  W -- no o expira --> PE[Pendiente<br/>no se libera el pedido]
  PE -- nuevo intento --> P
  C --> EN[Entregado<br/>lo marca el comercio]
```
*Tres rutas, un solo cobro: solo un pago validado libera el pedido. Es el flujo de cobro a entrega, con 3 rutas y 1 validación (`docs/flujo-cobro-entrega.png`).*

Aviso de pago robusto:
- La pantalla «Esperando pago» mantiene el celular encendido con Wake Lock.
- Cuando se confirma el pago, aparece una pantalla completa en verde con el importe, vibra el teléfono y se oye la voz: «Pago recibido. Ochenta y cinco pesos. Puedes entregar el pedido».
- El audio y el aviso solo se emiten después de que el servidor valida el pago, nunca con la confirmación del cliente.
- Si la app se cerró, al volver a abrirla se concilian los pagos y aparecen los pedidos por entregar.

### A.7 Arquitectura y seguridad (PDF pp. 6–7)
La pila se queda como estaba: es barata, se despliega en horas y alcanza para el piloto.

| Componente | Tecnología | Ajuste en la v2 |
|---|---|---|
| Frontend | React + TypeScript, como PWA | Wake Lock para mantener activa la pantalla del comerciante; la vibración sirve de respaldo del audio |
| Backend | Hono + Cloudflare Workers | Sin cambios |
| Datos | Cloudflare D1 | Una tabla de eventos de pago para conciliar y auditar |
| Pagos | pey + CoDi, con webhook validado | Una capa de abstracción `PaymentProvider` para poder cambiar de proveedor si la Puerta 0 falla |
| Tiempo real | Consulta cada 2–3 s mientras hay un cobro pendiente | Es más simple que WebSockets para el hackatón |
| Voz | Web Speech API (síntesis) | El dictado de importes pasa a P1 |
| Pruebas | Vitest y Playwright | Prueba E2E del flujo cobro → webhook → liberación → entrega |

Los controles imprescindibles no cambian y están en §5.

| Riesgo técnico | Respuesta |
|---|---|
| El navegador pasa a segundo plano y el aviso de voz no suena | Wake Lock y una pantalla dedicada «Esperando pago». El aviso visual a pantalla completa es la señal principal |
| Ruido de mercado | Vibración, color en toda la pantalla y volumen máximo en el aviso |
| Webhook tardío o duplicado | Idempotencia, el estado «Pendiente» a la vista y conciliación al reabrir la app |
| Android de gama baja | Presupuesto de rendimiento: carga inicial de menos de 200 KB y sin librerías pesadas |

### A.8 Alcance, equipo y plan (PDF pp. 7–8)
El P0 baja a siete funciones que, juntas, cuentan toda la historia en la demo. No se elimina nada importante: lo que sale del P0 pasa a P1 o se muestra como prototipo etiquetado.

| Prioridad | Funciones |
|---|---|
| P0, imprescindible | 1. Cobro CoDi real (QR) con webhook validado · 2. Aviso de pago visual, con voz y vibración · 3. Pedidos pagados y registro de entrega · 4. Compra como invitado en modo Express · 5. Modo Fácil en la pantalla de compra · 6. Familia con enlace de pago privado · 7. Catálogo precargado de un comercio |
| P1, si hay tiempo | Alta funcional del comerciante, Mis ventas, compartir el negocio con QR impreso, ayuda contextual, recomendación por enlace, pedidos anticipados, dictado de importes y práctica simulada |
| P1, prototipo etiquetado | El recorrido de alta del comerciante (8 pasos) y el acompañante con permisos |
| P2, futuro | Mapa de la CDMX, red de confianza persistente, catálogo con IA, programa de embajadores y asistente multilingüe |

La regla de recorte y los hitos están en §4.

Reparto para cuatro integrantes [To validate nombres y usuarios de GitHub]:

| Responsable | Trabajo P0 | Si termina antes |
|---|---|---|
| Pagos | Integración con pey, webhook, idempotencia y despliegue | Conciliación y Mis ventas |
| Comercio | Cobrar, aviso de pago, pedidos y entrega | Compartir negocio |
| Compra e inclusión | Compra como invitado, modos Express y Fácil, y voz | Ayuda contextual y práctica simulada |
| Familia y QA | Enlace privado, pago remoto, prueba E2E, guion y presentación | Prototipo del alta del comerciante |

### A.9 Hipótesis de negocio, diferenciación y canal (PDF pp. 8–9)
El cobro CoDi sigue sin comisión para el comerciante, y ese es su atractivo. El PDF dice que, por ley, SPEI y CoDi no cobran comisiones; esa parte está [To validate] según §10. Cerca gana dinero con lo que ofrece encima del cobro, empezando por quien más necesita que se usen los pagos digitales: bancos y gobierno. **Son hipótesis para probar en el piloto, no proyecciones.**

| Prioridad | Hipótesis | Quién paga | Qué se mide en el piloto |
|---|---|---|---|
| Principal | H2 · Alianza de activación | Un banco, una institución o un programa de gobierno que necesita activar cuentas CoDi y DiMo, y que se usen, para cumplir la nueva ley | Comercios y compradores activados por Cerca, transacciones por cuenta activada y costo por activación |
| Complemento | H1 · Plan Comercio | El negocio establecido, con una suscripción mensual baja por pedidos anticipados, reporte de ventas y aviso de pago avanzado. El tianguista usa la versión gratuita | Cuántos comercios activos pagarían y cuánto |
| Exploratoria | H3 · Familia premium | El familiar que paga, por compras recurrentes, recordatorios y varios beneficiarios | Compras Familia que repite el mismo pagador |

Por qué Cerca y no Mercado Pago o Clip:
- El pago por otra persona es un flujo nativo y no exige compartir cuentas.
- El modo Fácil está desde la primera pantalla, no escondido en un ajuste.
- El comprador ocasional puede comprar sin registrarse.
- El comerciante no paga comisión ni necesita terminal, porque usa CoDi sobre su propia cuenta.

Cerca no compite uno a uno contra Mercado Pago por usuarios. Se presenta como el aliado que hace que la infraestructura pública, CoDi y DiMo, se use de verdad. La diferencia se demuestra con los datos del piloto.

Canal de distribución. Cerca necesita un canal propio antes del piloto, porque en pagos gana quien tiene acceso a los usuarios. Las opciones, en orden de preferencia:
1. Un banco aliado que integre Cerca como herramienta para activar CoDi y DiMo en comercios pequeños.
2. Un mercado público o tianguis de la CDMX, con su administración o su asociación de locatarios como socio.
3. Un programa de gobierno local para digitalizar comercios.

**Decisión pendiente:** qué canal se busca primero después del hackatón. No se debe presentar a ninguno como aliado mientras no exista: las reglas prohíben alianzas falsas.

### A.10 Validación, piloto y métricas (PDF pp. 9–10)
La validación tiene dos etapas: pruebas de usabilidad durante el hackatón y un piloto de 4 a 6 semanas con 5 a 10 comercios reales.

Pruebas de usabilidad en el hackatón, siempre con consentimiento. Una muestra pequeña da evidencia de usabilidad, no representatividad estadística.

| Participante | Tarea | Qué se mide |
|---|---|---|
| Comerciante | Generar un cobro y entregar el pedido | Tiempo, errores y si entendió cuándo entregar |
| Adulto mayor | Completar una compra en modo Fácil | Cuánta ayuda necesitó y si entendió el importe y el comercio |
| Joven con poca experiencia | Comprar y pagar | Tiempo y errores |
| Consumidor digital | Comprar en modo Express | Toques hasta pagar |
| Familiar | Pagar a distancia una compra | Si identificó el comercio y el importe antes de pagar |

Piloto, después del hackatón. El equipo fija los umbrales exactos antes de arrancarlo.

| Métrica | Señal de que funciona |
|---|---|
| Comerciantes que completan la activación | La mayoría de los invitados termina el alta |
| Cobros por comercio por semana | Crecen semana a semana |
| Clientes que repiten | Más de uno de cada tres vuelve a comprar |
| Compras Familia | Al menos un pagador repite |
| Disposición a pagar (H1) | Los comerciantes activos dicen que pagarían una cuota |
| Recomendaciones que generan un nuevo comercio | Validan o descartan el efecto de red de Comunidad |

El aviso de pago en el piloto: si las pruebas en la calle muestran que la PWA no garantiza el aviso (por la pantalla apagada, el ruido o la batería), el piloto evalúa dos alternativas. Una es una app nativa ligera para Android. La otra es un aviso dedicado de bajo costo que el comercio deja junto a su puesto; esta también alimentaría la suscripción del Plan Comercio (H1).

### A.11 Riesgos y mitigaciones (PDF pp. 11–12)
Los cuatro riesgos de negocio más fuertes son la dependencia de pey, la baja adopción de CoDi, la falta de un canal de distribución y la competencia de Mercado Pago. Cada uno tiene una respuesta concreta.

| Riesgo | Impacto | Mitigación |
|---|---|---|
| pey no permite varios comercios | Alto: Cerca no pasa de un solo comercio | La Puerta 0 por escrito y la capa `PaymentProvider` para cambiar a la API CoDi de un banco aliado |
| Baja adopción de CoDi entre compradores | Alto: el comprador no sabe o no quiere pagar con CoDi | El enlace de pago con CoDi o tarjeta como alternativa, una guía del primer pago en el modo Fácil y aprovechar el impulso de la nueva ley |
| Sin canal de distribución | Alto: sin acceso a comercios y compradores no hay crecimiento | Cerrar como aliado a un banco, un mercado o un programa de gobierno antes del piloto |
| Competencia de Mercado Pago | Alto: ya está en las tienditas con QR y herramientas de gestión | No competir por usuarios; posicionarse como aliado de CoDi y DiMo, con Familia y el modo Fácil como diferenciadores |
| Bancos o Banxico lanzan un pago familiar nativo | Medio: Familia deja de ser exclusiva | Moverse primero y ofrecer Cerca a los bancos como la capa de experiencia de ese pago |
| Sin modelo de ingresos | Alto para la empresa, bajo para el hackatón | H2 como hipótesis principal y H1 como complemento, medidas en el piloto |
| Comerciante sin cuenta bancaria o sin CoDi activo | Medio: el alta se rompe antes del primer cobro | Empezar con comerciantes que ya tienen banco, acompañarlos en persona y apoyarse en el banco aliado |
| Pago remoto incompatible con algunos bancos | Medio: Familia falla en la demo | Usar el enlace de pago hospedado en lugar del CoDi push |
| El aviso de voz no se escucha | Medio: el comerciante no sabe cuándo entregar | Aviso visual a pantalla completa, vibración y Wake Lock; en el piloto, una app nativa o un aviso dedicado |
| No se cumple el efecto de red | Medio: el crecimiento depende del esfuerzo propio | Medirlo en el piloto antes de invertir en Comunidad |
| Alcance excesivo en el hackatón | Alto: la demo queda incompleta | Un P0 de siete funciones y una regla de recorte explícita |

### A.12 Guion de demostración y pitch (PDF pp. 12–13)
La demo dura unos tres minutos y muestra al menos una transacción real. Toda simulación lleva etiqueta. El guion de 6 pasos es la base de §4:
1. Doña Lupita abre Cerca, teclea 85 pesos y pulsa Cobrar. Aparece el QR.
2. Diego escanea el QR y paga con CoDi desde su banco. La pantalla de Doña Lupita se pone verde, vibra y dice: «Pago recibido. Ochenta y cinco pesos. Puedes entregar el pedido». (Transacción real.)
3. Don Manuel arma su pedido en modo Fácil, escucha el importe y elige «Que lo pague alguien más».
4. Su hija recibe el enlace en otra ciudad, revisa el comercio y el importe, y paga desde su banco.
5. Doña Lupita recibe el aviso, entrega a Don Manuel y marca «Entregado».
6. Cierre: una pantalla con el prototipo del alta del comerciante y las métricas del piloto, etiquetada como prototipo. Ahí se muestran las métricas que se van a medir, no resultados.

<details>
<summary>Pitch ajustado (texto completo del PDF)</summary>

México ya tiene la ley y la infraestructura: desde noviembre está vigente la Ley de Economía Digital, y CoDi y DiMo existen desde hace años. Lo que falta es que la gente los use. En el tianguis, en la fonda y en la tienda de la esquina, el efectivo sigue mandando. Cerca convierte esa ley en uso real.

Con Cerca, un comerciante cobra con su propio celular, sin terminal y sin comisiones. Un joven paga sin efectivo. Una persona mayor compra con instrucciones claras y, si lo necesita, su familia paga desde otra ciudad sin compartir contraseñas. Es el pago familiar que CoDi y DiMo todavía no tienen.

Gracias a pey y CoDi, cada pago confirmado activa algo real: avisa al comercio, libera el pedido y registra la entrega. Hoy lo vieron funcionar con dinero real.

No venimos a competir con los grandes por usuarios. Venimos a ser el aliado de bancos y gobierno para que CoDi y DiMo lleguen al comercio de siempre. El siguiente paso es un piloto con diez comercios de un mercado de la Ciudad de México, junto a un aliado, para medir uso semanal, clientes que regresan y costo por comercio activado.

**Cerca. El comercio de siempre, para todas las generaciones.**

</details>

Notas para decir el pitch sin romper las reglas:
- «sin comisiones» se atribuye a su fuente (§10).
- «el pago familiar que CoDi y DiMo todavía no tienen» y «por ley» están [To validate].
- «junto a un aliado» se refiere al plan; no hay aliado confirmado.

Referencias de trabajo del PDF: documentación de pey · Banco de México · WCAG 2.2 · Cloudflare Workers.

## Anexo B — Hackatón México 2026: datos clave (página del evento y reglas consultadas el 2026-12-15)

- **Organizan:** SpaceXAI, Pey y AI Builders México, con SEDECO y Utopía.
- **Mentores:** Scale AI, ADTD, OpenBank y Primero AI.
- **Jurado:** Pey, AI Builders México y Mau Barón.
- **Fechas:**
  - 14 nov: arranque.
  - 15 dic: cierre a las 23:59 (CDMX). Solo cuenta el sello del Portal.
  - 19 dic: resultados.
- **Por qué ahora, según los organizadores:** CoDi cobra y paga al instante entre cuentas, con 0 % de comisión por transacción, y las nuevas reglas nacionales arrancan el 14 dic. La hoja de ideas pide elegir un caso y mostrar el recorrido completo: un cobro, una acción y un resultado visible.
- **Integración mínima:** generar por lo menos un mensaje de cobro CoDi con la API de pey (QR, push o link) y reaccionar a su resultado. Tiene que correr en producción. El acceso se pide en el Portal, se da por orden de llegada y no está garantizado antes del cierre.
- **Criterios:** se califican de 1 a 10 y se ponderan así: CoDi y API 30 %, Impacto 25 %, Ejecución técnica 15 %, Experiencia y diseño 15 % y Originalidad 15 %. Si hay empate, gana el mayor puntaje en CoDi y API, luego el de Impacto, y al final decide la presidencia del jurado.
- **Entregables:** están en §8. La Demo, el video y el repo tienen que seguir accesibles al menos hasta el 19 dic; se recomienda hasta el 31 ene 2027.
- **Prohibido:**
  - engañar al pagador sobre quién cobra, cuánto o por qué;
  - mandar cobros masivos que nadie pidió, o hacer phishing;
  - cobrar en cuentas concentradoras (sí se permite dispersar directo a terceros);
  - saltarse límites técnicos, hacer ingeniería inversa o extracción automatizada, o usar la API para compararse con competidores;
  - afectar la seguridad o la disponibilidad de la API o de CoDi;
  - revender la API u ofrecerla como servicio propio, o construir una infraestructura de cobro que compita con ella;
  - usar nombres que parezcan productos oficiales, o presentar un respaldo que no existe;
  - inventar métricas, usuarios, ingresos o alianzas;
  - tener componentes previos sin declarar, plagiar o duplicar entregas;
  - no contestar una verificación en 48 h.
- **Permitido:** puntos de venta, sistemas de gestión, e-commerce y herramientas de conciliación que usen la API.
- **Equipos:** de 1 a 10 personas. Para registrarse hay que tener 18 años o más; de 15 a 17 se puede con el consentimiento escrito de un tutor. Un menor no puede tener credenciales de la API.
- **Ganadores previos:**

| Proyecto | Lugar | Qué hace | Link |
|---|---|---|---|
| Varísimo | 1.º en OpenAI DevDay Exchange | Asistente de cobros CoDi por WhatsApp para pequeños comercios | https://varisimo.vercel.app/ |
| Barrio | 2.º en OpenAI DevDay Exchange | Pedidos por voz o texto en los negocios de la colonia, pagados con CoDi | https://jade-paprenjak-a98b06.netlify.app/ |
| Transfiereme | 3.º en OpenAI DevDay Exchange | Plataforma de cobros CoDi para vendedores | https://github.com/rarmentas/dev-dey-transfiereme |
| Abarpay | 1.º en Cursor Hackatón | Punto de venta con CoDi para tienditas y abarrotes | https://github.com/carlosgdelvalle/tienditapp |
| Nonco | 2.º en Cursor Hackatón | Herramientas sobre pey: CLI, x402, cobranza y control de acceso | https://pey-hackathon.exe.xyz/ |
| Coperacha | 3.º en Cursor Hackatón | Colectas entre amigos: si se llega a la meta, cada quien paga con CoDi | https://coperacha.app/ |

- **Links:**
  - Reglas: https://hackatonmexico.com/reglas
  - Ideas: https://hackatonmexico.com/ideas
  - Portal: https://pey.build/
  - Documentación de pey: https://docs.pey.mx/
  - Contacto: hola@aibuilders.lat

## Executable config

> uak lee el último bloque desde el `main` remoto: este bloque debe seguir siendo el último del archivo.

```text
Mode: hackathon
Backlog-Proposed-Epoch: 0
Backlog-Approved: no
Autonomy: yes
Auto-Merge: no
Review-Mode: claims
Plan-Channel: main
Freeze-Epoch: 0
Lease-Seconds: 14400
Review-Lease-Seconds: 86400
Events-Per-Session: 150
Checkpoint-Percent: 60
Merge-Lease-Seconds: 1800
Merge-Wait-Seconds: 180
Max-Parallel-Subagents: 3
Opus-Subagents-Per-Session: 4
Pace: auto
Subagent-Hard-Cap: 4
Strong-Hard-Cap: 4
Subagents-Per-Session: 30
Subagents-Per-Machine: 6
Subagent-Burst-Per-Minute: 6
Max-Worktree-Agents: 4
Blackbox: on
Live-URL: -
Additive-Paths: -
Test-First: yes
```
