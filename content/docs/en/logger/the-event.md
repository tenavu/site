# The event

One line of JSON. The names come from [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/), and what it does not have starts with `tenavu.`. This page has the ones that you use most. [The contract](../contribute/contract.md) explains every field that the connectors write, and there is a [schema](https://github.com/tenavu/tenavu-contract/blob/main/schemas/log-event.schema.json).

## In every event

| Field | What it is |
|---|---|
| `timestamp`, `severity_text`, `body` | when, how serious, and your message |
| `service.name`, `service.version`, `deployment.environment.name` | the application, its version and its environment |
| `tenavu.correlation_id` | the id of the request |
| `tenavu.business.key` | the [order or record](find-a-call.md#give-the-key-once), when you gave one |
| `tenavu.flow.name` | the flow |
| `trace_id`, `span_id` | the trace, when Mule gives one to the step. In our tests, that was with Mule 4.11 and its OpenTelemetry export on. [What a trace is](send-the-events.md#and-the-traces) |
| `tenavu.masked_fields` | what was hidden |

`service.name` is the name of the application: on CloudHub, the name that you gave it there. A field with no value is left out.

## Trace points

`tenavu.trace_point` says where in the flow the event was written, and each one adds its own fields:

| Trace point | Adds |
|---|---|
| `server.start` | the method, the route, the client and the size of the request: `http.request.method`, `http.route`, `tenavu.client.id`, `http.request.body.size` |
| `server.end` | the status, the time, the outcome and the summary: `http.response.status_code`, `tenavu.duration_ms`, `tenavu.outcome`, `tenavu.outcome_category`, `tenavu.summary` |
| `consumer.start`, `consumer.end` | the same idea, for a message or a schedule. The start says what started the flow, in `tenavu.trigger`. The end has no status |
| `client.start`, `client.end` | the system you called, the time, and how it ended: `server.service.name`, `tenavu.connector`, `tenavu.duration_ms`, `error.type`. [More for each connector](outbound-calls.md#what-each-connector-gives) |
| `producer.send` | a message that was sent |
| `error` | the type, the message, and the place in the flow: `error.type`, `exception.message`, `code.file.path`, `code.line.number`, `tenavu.component.path` |
| `internal` | nothing: it is a step of your own |

## Fields that you fill

The ones that you use most. [Operations](operations.md#log) has them all, with their rules.

| In the step | In the event |
|---|---|
| `message` | `body` |
| `eventName` | `otel.event.name`, a fixed name to search for |
| `processStage` | `tenavu.process.stage`, the step of the business |
| `outcome` | `tenavu.outcome`, such as `payment_declined`. With none, [the end decides](operations.md#how-an-end-is-decided) |
| `content` | `tenavu.content`, masked |
| `attributes` | fields of your own, with dots in the name |

The example adds the amount and the branch of a payment with `attributes`:

{{attributes}}

## The error

{{event-error}}

The address in the message is hidden. A database error and a SOAP fault have no message here, because it can repeat your data. The same goes for a `scatter-gather` with one of them inside. The message of an error is cut at 500 characters. `tenavu.upstream.body` is what the other system answered, also masked. The `tenavu.problem.` fields are what the client got, when [tenavu-errors](../errors/with-logger.md) answers.

## The summary

The end of a flow says which steps it passed, which calls it made, and where it failed:

{{event-end}}

- **It needs the start.** The time and the summary come from the `server.start` or the `consumer.start`. Write it in the flow that has the source, or use [the automatic events](automatic-events.md).
- **It needs the `error` event.** When your handler ends the error with `on-error-continue`, the summary has the failure only if the handler logged it.
- **It lists at most** 20 steps and 20 calls, and says how many it left out. A call that nobody logged is not there.

## Size

An event has at most 7168 bytes. Above that, these leave the event, in this order, until it fits: the payload, the content, the stack trace, the body of the other system, the causes, the summary. Then it has `tenavu.truncated`.
