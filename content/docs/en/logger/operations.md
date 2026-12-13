# Operations

Two operations and a scope, with every field and its rule. [Add it to your application](install.md) shows how to start.

## log

Writes one event. Your message does not change. This step is not in the example:

```xml
<tenavu-logger:log tracePoint="internal" message="Stock checked"/>
```

| Field | Default | What to know |
|---|---|---|
| `message` | required | The `body` of the event |
| `level` | `INFO` | `TRACE`, `DEBUG`, `INFO`, `WARN` or `ERROR`. Another value is written as `INFO` |
| `tracePoint` | none | [Where in the flow](the-event.md#trace-points). `client.start`, `client.end` and `producer.send` belong to the scope, so they are left out here |
| `eventName` | none | Lowercase words with dots, such as `order.received` |
| `processStage` | none | `Card Authorisation` becomes `card_authorisation`. Use letters with no accent |
| `outcome` | [computed at the end](#how-an-end-is-decided) | What happened, such as `payment_declined`. Lowercase letters, digits and `_`: it is not converted, and another value is left out |
| `outcomeCategory` | [computed at the end](#how-an-end-is-decided) | `business` or `technical`. Only on an end that did not succeed |
| `loggerCategory` | the trace point's | [A logger of your own](#a-logger-of-your-own) |
| `businessKey` | the one received | Only on `server.start` and `consumer.start`. [The rules of a key](follow-a-record.md#what-can-be-a-key) |
| `content` | none | An expression: write `#['note']`, and not `note`. [What can be read](#what-can-be-read) |
| `attributes` | none | Fields of your own, with dots in the name. A name of the event itself, or one that starts with `tenavu.` or `otel.`, is left out. A value is a text, a number, true or false, or a list of them |
| `problem` | none | Only on `error`: [the answer that the client got](#an-error-with-its-answer) |

A value that breaks one of these rules is left out, with a warning in the logger `com.tenavu.logger`, and your flow goes on. Two things do fail: an expression of yours with an error, and a `content` that is not an expression.

**The Advanced tab.** These read the message by themselves. Leave them alone, unless the value is in another place:

| Field | Default | What it is for |
|---|---|---|
| `messageAttributes` | `#[attributes]` | The request or the message that arrived, and the key received |
| `payload` | `#[payload]` | Its size and its type. Its value only on a start or an end at `DEBUG`, with `tenavu.payload.enabled=true` |
| `error` | `#[error]` | The error, on `error` and on an end |
| `status` | `#[vars.httpStatus]` | The HTTP status, from 100 to 599 |
| `failedStatuses` | `#[vars.tenavuFailedStatuses]` | What the failed parts of a `partial` answered |

With `#[null]`, the step does not read that part, and its fields are not in the event.

## log-json

The same fields, and it also gives you the JSON, at any level. Give it a `target`, or the JSON takes the place of your payload. [An example](send-the-events.md#from-your-flow).

When the configuration cannot be used, it gives `null`.

## log-request

A scope around one call. It has `level`, `message`, `eventName`, `processStage`, `loggerCategory`, `attributes`, `payload`, `messageAttributes`, `target` and `targetValue`, and one field of its own:

| Field | Default | What it is |
|---|---|---|
| `peer` | none | The name of the system that you call |

- The `level` is for a call that worked. A failure is always `ERROR`.
- With no `message`, the events say `Request started`, and then `Request finished` or `Request failed`. A message that you publish says `Message sent` or `Message not sent`.
- A variable that you set inside the scope is lost when the scope has a `target`.
- Put one call in each scope. With two inside, the event after them has no status and no other result.
- A connection that fails keeps its own type, such as `JMS:CONNECTIVITY`, so your handler for that type still works.
- When the call builds its own body, the size of the request is not written. Give the same body in `payload` to have it.

[How to use it](outbound-calls.md).

## How an end is decided

This is for `server.end` and `consumer.end`, when you do not fill the fields yourself.

**The status**, only on `server.end`, is the variable `httpStatus`: set it in your flow, or give `status`. On an [automatic end](automatic-events.md) of a flow that failed, `tenavuErrorStatus` comes first. [tenavu-errors](../errors/configuration.md#variables) leaves it.

**The outcome** comes from that status: 404 is `not_found`, any other from 400 is `failure`, and the rest is `success`. With no status, it is `failure` when there is an error, and `success` when there is none. So when your handler ends the error with `on-error-continue`, set `httpStatus` too, or the end says `success`. A `consumer.end` has no status: there, write the end yourself, with `outcome="failure"`.

**The category** says whose failure it was. The first line that matches decides:

| The end | Category |
|---|---|
| `partial`, and a part failed with 500 or more, or with 401, 403, 407, 408 or 429 | `technical` |
| any other outcome that is not `failure`, such as `payment_declined` | `business` |
| on `server.end`, a status from 400 to 499, except 401, 403, 407, 408 and 429 | `business` |
| anything else | `technical` |

**When only some parts worked,** an automatic end cannot know it. Set the variable `tenavuOutcome` to `partial`, and `tenavuFailedStatuses` to the list of the statuses that failed. [With a Salesforce composite](../errors/salesforce-composite.md#say-it-in-the-log).

## An error with its answer

Give the answer in `problem`, and the event says what the client got. [The handler of the example](../errors/with-logger.md) does it.

- The status inside the answer chooses the level: `ERROR` from 500, `WARN` below. Your `level` does not count.
- `status` is what your listener sent. Give `#[null]` in a flow that answers nobody, such as one that reads a queue.
- `tenavu.upstream.body` is what the other system answered, with at most 2000 characters. A `scatter-gather` that failed does not have it.
- Write it once for each failure.

## What can be read

| Type of the data | In the event |
|---|---|
| JSON | Each field, masked by its name and its value |
| Java, such as a map or a list | The same. A date or a stream inside it is `[REDACTED]` |
| `text/plain` | One text, masked by its value |
| Anything else, such as XML or CSV | `[REDACTED]` |

## A logger of your own

Each kind of event has [its own logger](cloudhub.md#change-the-level-of-one-kind-of-event). With `loggerCategory="orders.payment"`, the event goes to `tenavu.logger.orders.payment`, and you can change the level of those alone.

- Use `a-z`, `0-9`, `_` and `-`, with dots between the words, up to 64 characters.
- It takes a text or a `${property}`. With an expression, the application does not deploy.
- `debug` is taken by [the debug session](debug-one-request.md).
