# Cancel an order

Add `POST /orders/{orderId}/cancellation` to the Orders API.

The client sends the reason, which is one of `CHANGED_MIND`, `WRONG_ITEM` or `LATE`. The API asks the orders backend to cancel the order, with `POST /orders/{orderId}/cancellation`, and answers 201 with the order id, the status `CANCELLED` and the reason.

A missing or unknown reason is a 400. An order that does not exist is a 404.

The backend answers 409 when the order has already left the warehouse. Our client must get a 409 too, with the code `ORDER_ALREADY_SHIPPED`.

The backend can be slow. When it does not answer within 5 seconds, the client gets a 504.

The mobile app sends the same request again when it loses the connection. Each request has an `Idempotency-Key` header, and a repeated key must not cancel twice: the backend sends an e-mail to the customer for every cancellation it receives. The repeated request gets the first answer.
