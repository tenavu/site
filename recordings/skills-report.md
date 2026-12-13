`POST /orders/{orderId}/cancellation` is in place and `./build.sh` passes: 18 MUnit tests, 0 failures (the 4 that already existed and 14 new ones). Every requirement has a test that names its ID. Nothing is committed.

**What already existed:** I looked in `src/main/resources/api/`, at the router config, the `pom.xml` and the docs. The only spec is the project's own `orders-api.yaml`, a real spec that already serves the two GET operations, so I extended it rather than replacing it. The pom names no Exchange asset, and no System API for the orders backend is mentioned anywhere. The app keeps calling the backend directly through its existing `orders-backend-config`.

## Requirements
| ID | Requirement | Source |
|---|---|---|
| R1 | `POST /orders/{orderId}/cancellation` exists | requirements.md §1 |
| R2 | The reason is one of `CHANGED_MIND`, `WRONG_ITEM`, `LATE` | §2 |
| R3 | The API calls the backend `POST /orders/{orderId}/cancellation` with `{reason}` | §2 + your brief |
| R4 | It answers 201 with the order id, `CANCELLED` and the reason | §2 |
| R5 | A missing reason is a 400 | §3 |
| R6 | An unknown reason is a 400 | §3 |
| R7 | An order that does not exist is a 404 | §3 |
| R8 | The backend's 409 reaches the client as 409 `ORDER_ALREADY_SHIPPED` | §4 |
| R9 | No backend answer within 5 s is a 504 | §5 |
| R10 | Every request has an `Idempotency-Key` header. I assumed it is required, so a missing one is a 400 | §6 |
| R11 | A repeated key must not cancel twice (the backend e-mails on every cancellation) | §6 |
| R12 | A repeated request gets the first answer | §6 |
| R13 | A key is remembered for 48 h, and a repeat whose first call has no known result gets 409 | profile ACME-IDEM-1 |
| R14 | A backend timeout is 504, an unreachable backend 503, both with `Retry-After: 30` | profile MERR-3 override |
| R15 | The flow is named `acme-orders-cancel-flow` | profile `mulesoft.naming.flow` |

## How it works
- **Resends:** the mobile app resends the same request, and the backend has no idempotency key of its own. I added a store keyed by `orderId:Idempotency-Key`: persistent, kept for 48 h, set in `config.yaml`. The key is claimed atomically before the backend call, and the answer is recorded after it.
  - **A definite answer (201, 404, 409)** is stored, and a repeat gets it back without calling the backend.
  - **An unknown outcome** (timeout, unreachable, backend 5xx) keeps the key "in progress", logs a `orders.cancel.reconcile` entry, and repeats get 409 `IDEMPOTENCY_KEY_IN_PROGRESS`.
  - **A backend 4xx rejection** releases the key, so a resend can try again.
- **Mutation check:** with the atomic claim turned off, 3 of the duplicate tests fail.
- **Slow backend:** 5 s response timeout and 1 s connection timeout (both already configured). I did not add a circuit breaker or retries:
  - **Retries:** the backend call is not idempotent, so retrying it could cancel twice.
  - **Circuit breaker:** nothing says how much traffic there is. Resends of a hung call get the 409 without reaching the backend, which already limits the load.

## Profile
- **Flow name:** `acme-orders-cancel-flow`, plus a private flow `acme-orders-cancel-backend-flow`. The APIkit flow keeps the router's own name.
- **Rules:** ACME-IDEM-1 and the MERR-3 override are both applied. The profile has no `precedence` setting, so I followed the profile for the new code.
- **Where it differs from existing code (reported, not changed):**
  - The app has no global error handler, so the new flow handles its own errors.
  - The GET operations answer 500 on a backend timeout instead of 504.
  - The GET operations declare no `security`.
  - The base URI has no major version.
  - There is no JSON layout in `log4j2.xml`, so the new loggers write one-line JSON text.
- **One small change to existing code:** I added a `415` mapping to the listener's error handler, because the new endpoint takes a JSON body.

## Decisions for you
1. **A retry after a 504 or 503 gets 409 for 48 h.** That is what ACME-IDEM-1 says, but the 504/503 also tells the app to retry after 30 s, and that retry will hit the 409. Each such case is logged for reconciliation, but nothing reconciles it yet. Should the API look up the order's state in the backend to settle it? That needs a backend operation the requirements don't name.
2. **A 503 is treated as an unknown outcome.** Mule reports "connection refused" and "connection lost after sending" as the same error, so the key is kept. Confirm.
3. **Keys are per order, and a new key reaches the backend again.** The same order cancelled with a different key calls the backend again (and may e-mail again). Should a second cancellation of the same order be blocked whatever the key?
4. **A repeat with the same key but a different reason** gets the first answer. Confirm, or should it be a 422?
5. **My assumptions:**
   - The API is a System API.
   - `Idempotency-Key` is required, 1 to 64 characters.
   - A backend 409 always means "already shipped".
   - Other backend errors are 502 `BACKEND_ERROR`.
   - `security: []` is declared, because the gateway authenticates.
6. **Multiple workers:** on CE the store is local to each worker. On CloudHub with more than one worker it must be Object Store v2, or a database table with a unique key.
7. **Follow-ups:** publish the spec to Exchange (not done, it's your call). Should the GET operations get 504/503 and the global error handler?

## Final check
| ID | Status | Where | Test |
|---|---|---|---|
| R1 | done and tested | spec; `post:\orders\(orderId)\cancellation…` | `r1-r3-r4-cancel-order-gives-201-test` |
| R2 | done and tested | spec `CancellationReason` | `r2-every-allowed-reason-is-accepted-test`, `r2-r6-unknown-reason-gives-400-test` |
| R3 | done and tested | `acme-orders-cancel-backend-flow` | `r1-r3-r4-…` (checks the body sent and the order id) |
| R4 | done and tested | same flow, "Build cancelled answer" | `r1-r3-r4-…` |
| R5 | done and tested | spec `required: [reason]` | `r5-missing-reason-gives-400-test` |
| R6 | done and tested | spec enum | `r2-r6-unknown-reason-gives-400-test` |
| R7 | done and tested | backend 404 branch | `r7-unknown-order-gives-404-test` |
| R8 | done and tested | backend 409 branch | `r8-shipped-order-gives-409-order-already-shipped-test` |
| R9 | done and tested | `orders.backend.timeoutMillis: 5000`; timeout handler | `r9-r14-backend-timeout-gives-504-with-retry-after-test` |
| R10 | done and tested | spec header `required` | `r10-missing-idempotency-key-gives-400-test` |
| R11 | done and tested | claim with `failIfPresent`, release on rejection | `r11-r12-repeated-key-…`, `r11-different-keys-…`, `r11-backend-rejection-releases-the-key-test` |
| R12 | done and tested | stored response replayed | `r11-r12-repeated-key-cancels-once-and-gets-first-answer-test`, `r12-repeat-after-already-shipped-gets-the-same-409-test` |
| R13 | done and tested | store kept 48 h (`idempotencyTtlHours`); in-progress branch | `r13-repeat-after-504-gives-409-and-keeps-the-key-test`. The 48 h itself is checked by reading the configuration: a test can't wait two days |
| R14 | done and tested | timeout and connectivity handlers, `retryAfterSeconds` | `r9-r14-…`, `r14-backend-unreachable-gives-503-with-retry-after-test` |
| R15 | done, no test | `orders-api.xml` | it's a naming rule, checked by reading the flow names |
