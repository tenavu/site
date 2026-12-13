Implement POST /orders/{orderId}/cancellation.

Requirements: docs/order-cancellation/requirements.md
Contract: extend src/main/resources/api/orders-api.yaml
Our rules: engineering/profile.yaml
Who calls it: the mobile app, which sends the request again when it loses the connection
What it calls: the orders backend, with { "reason": "..." }. It has no idempotency key of its own.
Out of scope: authentication. The API gateway does it.
Done when: ./build.sh passes and every requirement has a test
