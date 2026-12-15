# Pass up another API's error

You need this page only when one of your Mule APIs calls another one. The payments API of [the example](first-application.md) calls no other API of yours, so it does not have this. The code here is from the three APIs of [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers), where an experience API calls a process API.

## The problem it solves

A client asks to cancel an order that was already shipped. The process API knows why it cannot be done, and it answers:

```json
{
  "type": "urn:tenavu:problem:order-already-shipped",
  "title": "Order already shipped",
  "status": 409,
  "detail": "The order has left the warehouse and cannot be cancelled.",
  "code": "ORD-409",
  "origin": "orders-prc-api",
  "correlationId": "run-trust"
}
```

But the client called the experience API. By default, that API does not pass on a text that it did not write, so the client gets the general answer for a 409:

```json
{
  "type": "urn:tenavu:problem:conflict",
  "title": "Conflict",
  "status": 409,
  "detail": "The request was not completed: the status and the title say why.",
  "correlationId": "run-trust",
  "origin": "orders-exp-api"
}
```

The reason is lost. When both APIs are yours, you can let it through.

## Let it through

Add one property to the API that **makes** the call, here `orders-exp-api`. Nothing changes in its flows, or in the other API:

{{trust}}

The value is the start of the `type` in the answer of the other API. Compare it with the first JSON above: the `type` starts with `urn:tenavu:problem:`. That is what tenavu-errors writes when you change nothing.

Now the client of the experience API gets the real reason:

```json
{
  "type": "urn:tenavu:problem:order-already-shipped",
  "title": "Order already shipped",
  "status": 409,
  "detail": "The order has left the warehouse and cannot be cancelled.",
  "correlationId": "run-trust",
  "origin": "orders-prc-api",
  "code": "ORD-409"
}
```

The `origin` says which application found the problem.

With three APIs in a line, each one that calls another needs the property. On CloudHub it can be in the properties file, or in [the Properties tab](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props).

## Use a start of your own

`urn:tenavu:problem:` is the same for every company that uses this connector. If your API also calls the API of a partner, use a start that is only yours, so that a partner's text never goes up by mistake. It takes two properties.

In the API that **answers**, change how its problems start:

```properties
tenavu.errors.type_base=https://errors.acme.com/
```

In the API that **calls** it, accept that start:

```properties
tenavu.errors.trusted_type_bases=https://errors.acme.com/
```

The address does not need to exist: it is only a name. It has to end in `/` or `:`. To accept more than one, put commas between them. Never use a value like `https:`, which accepts the text of any system.

## What goes up, and what does not

| What happened | What the client gets |
|---|---|
| Both APIs answer with the same status, as the 409 above | the whole problem from below |
| The status changes, such as a 500 that becomes a 502 | your own problem, with the `code` and the `origin` from below |
| The API below answered 401, 403 or 407 | nothing of it |
| Its `type` does not start with a value you accept | nothing of it |

The `correlationId` is always the one of your application. The body is read up to 1 MiB.
