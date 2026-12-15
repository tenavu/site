# The contract

The contract is a document, not a program: you do not install it. It says what the three connectors write, so that one search works in the log of any of them. Version 1.0 is still a draft.

This page says what each field means and which connector writes it. To change one, see [what a change in the contract reaches](index.md#what-a-change-in-the-contract-reaches).

## What is in it

| Part | What it says | Read more |
|---|---|---|
| 1. The log event | the name of each field, and when it is there | [The event](../logger/the-event.md) |
| 2. How data is hidden | what is never written, and how a company adds its rules | [Hide your own fields](../logger/protect-your-data.md) |
| 3. The error answer | what the client gets, and with which status | [The answer and the event](../errors/answer-and-event.md) |
| 4. The audit line | who did what | [The audit line](../audit/the-line.md) |

The complete text is in [docs/contract.md](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md), with a [schema](https://github.com/tenavu/tenavu-contract/tree/main/schemas) for a program to check a line.

The names come from [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/), when it has one. The others start with `tenavu.`.

In the tables below, "errors" is tenavu-errors when it writes its own line. [With tenavu-logger](../errors/with-logger.md), the logger writes the line of the error. A field with no value is left out.

## Who wrote the line, and when

| Field | What it means | Written by |
|---|---|---|
| `timestamp` | when, in UTC | all three |
| `severity_text`, `severity_number` | how serious it is, as a word and as a number: `DEBUG` is 5, `INFO` is 9, `WARN` is 13, `ERROR` is 17 | all three |
| `body` | the message | all three |
| `service.name` | the application | all three |
| `service.version` | its version, from `tenavu.service.version` | all three |
| `deployment.environment.name` | the environment, from `tenavu.environment.name` | all three |
| `tenavu.api.layer` | the layer of the API: `experience`, `process` or `system`, from the property of the same name | all three |
| `tenavu.contract.version` | the version of the contract that the line follows | all three |

## Which request it is about

| Field | What it means | Written by |
|---|---|---|
| `tenavu.correlation_id` | the id that Mule gives to the request | all three |
| `tenavu.business.key` | the order or the record. [Find a call or an order](../logger/find-a-call.md#give-the-key-once) | logger, audit |
| `tenavu.client.id` | the application that called, at the start of the request | logger |
| `user.id` | the person. Always hidden in the log; in the audit, until [you allow it](../audit/who-did-it.md#the-person) | logger, audit |
| `trace_id`, `span_id` | the trace, when Mule gives one to the step | logger |

## Where in the flow

| Field | What it means | Written by |
|---|---|---|
| `tenavu.trace_point` | the moment: the start or the end of a flow, a call, a step or an error. [The list](../logger/the-event.md#trace-points) | logger, errors |
| `tenavu.flow.name` | the flow | logger |
| `tenavu.component.path` | the processor: its flow and its position in it | logger, errors |
| `code.file.path`, `code.line.number` | the file and the line of that processor | logger, errors |
| `tenavu.process.stage` | the step of the business, such as `card_authorisation` | logger |
| `tenavu.trigger` | what started a flow that no request started: a message, a timer, an e-mail, a file | logger |
| `otel.event.name` | a fixed name to search for. In the audit it is always `tenavu.audit` | logger, audit |

## How it ended

| Field | What it means | Written by |
|---|---|---|
| `tenavu.outcome` | the result: `success`, `failure`, `partial`, `skipped`, `not_found`, `denied`, or one of your own. In the audit, only `success`, `failure` or `denied` | logger, audit |
| `tenavu.outcome_category` | who has to act when it was not a success: `business` (the request was not accepted) or `technical` (a system failed) | logger |
| `tenavu.duration_ms` | how long the flow or the call took, in milliseconds | logger |
| `http.response.status_code` | the HTTP status | logger, errors |
| `tenavu.summary` | the steps, the calls and the error of the whole flow, at its end | logger |

## The request and the calls

Only tenavu-logger writes these:

| Field | What it means |
|---|---|
| `http.request.method`, `http.route` | the method and the route of the request |
| `http.request.body.size`, `http.response.body.size`, `messaging.message.body.size` | the size in bytes, when Mule already knows it |
| `tenavu.media_type` | the type of the content, such as `application/json` |
| `url.query`, `http.request.header.`, `http.response.header.` | the query, and the headers of [your list](../logger/configuration.md#data) or of the default one, each with its name after the dot. Only at `DEBUG` |
| `server.service.name` | the system that you called, with the name that you gave it |
| `tenavu.connector` | the connector of the call, such as `http`, `db` or `jms` |
| `db.operation.name`, `tenavu.db.affected_rows` | the database operation, and how many rows it changed |
| `db.response.status_code`, `tenavu.db.vendor_code` | the code of a database error: the standard one, and the one of that database |
| `rpc.system.name`, `rpc.status_code`, `tenavu.soap.fault.subcode` | a SOAP call, and the codes of its fault |
| `messaging.system.name`, `messaging.destination.name`, `messaging.message.id` | the message system, the queue and the id of the message |
| `tenavu.messaging.redelivered`, `tenavu.messaging.delivery_count` | if the message was delivered before, and how many times |
| `file.size` | the size of a file that was read, in bytes |

## The error

Some of these say in the log what the client got. For those, the table names the member of the [error answer](../errors/answer-and-event.md) with the same value.

| Field | What it means | Written by |
|---|---|---|
| `error.type` | the Mule error, such as `HTTP:TIMEOUT` | logger, errors |
| `exception.message` | the text of the error, with the data hidden. Not there for a database error or a SOAP fault, because it can repeat your data | logger |
| `exception.stacktrace` | the Java stack trace, only at `DEBUG` | logger |
| `tenavu.upstream.body` | what the other system answered, with the data hidden | logger |
| `tenavu.problem.type` | the kind of problem: in the answer, `type` | logger, errors |
| `tenavu.problem.code` | the error code of the company: in the answer, `code` | logger, errors |
| `tenavu.problem.origin` | the application that found the problem: in the answer, `origin` | logger |
| `tenavu.problem.causes`, `tenavu.problem.causes_omitted` | each route that failed, and how many were left out: in the answer, `causes`, `causes_omitted` | logger |

The `correlationId` of the answer is `tenavu.correlation_id`: when the client sends you this id, you find the line.

## The audit

Only tenavu-audit writes these:

| Field | What it means |
|---|---|
| `tenavu.audit.client.id` | the application that did it, or `anonymous` |
| `tenavu.audit.action` | what was done, such as `update` |
| `tenavu.audit.resource.type` | the kind of record, such as `order` |
| `tenavu.audit.resource.id` | the number of the record |

## The data, and the line itself

| Field | What it means | Written by |
|---|---|---|
| `tenavu.content` | what you chose to log | logger |
| `tenavu.payload` | the whole message, only at `DEBUG` and only when you turn it on | logger |
| `tenavu.masked_fields` | which fields were hidden, never their values | all three |
| `tenavu.truncated` | the line was too big: the logger cut it, or the audit warns that a tool may cut it | logger, audit |
| `tenavu.debug_session` | an extra line, of [a request that you follow in detail](../logger/debug-one-request.md) | logger |

You can add fields of your own to a log event, with [`attributes`](../logger/the-event.md#fields-that-you-fill). Their names cannot start with `tenavu.` or `otel.`.

## What is never written

In a log or audit line, no configuration turns these off:

- A field with the name of a password, a token or a key is removed.
- A card number never appears whole: at most its last four digits.
- The whole message and the stack trace never appear at `INFO` or above.

E-mails, IBANs, phones and IP addresses are hidden too. Only tenavu-logger can change that, with a policy. The one exception is the person in the audit, when you allow it. All of this knows names and formats, so it is not a guarantee: see [what can pass](../logger/protect-your-data.md#what-can-pass).

## When the contract changes

A field that is removed, or that changes its name or its meaning, asks for a new major version. A new optional field asks for a minor one. While 1.0 is a draft, it can still change.
