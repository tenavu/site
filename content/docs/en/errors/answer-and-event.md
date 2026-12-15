# The answer and the event

## What the client gets

`Content-Type: application/problem+json`, with these members:

| Member | Always | What it is |
|---|---|---|
| `type` | yes | the kind of problem: the base and the slug of the row |
| `title` | yes | a short name, the same every time |
| `status` | yes | the HTTP status |
| `detail` | almost | a sentence for the client. A problem passed up from another API can have none |
| `correlationId` | yes | Mule's correlation id. The same one is in the log |
| `code` | no | the code of the row |
| `origin` | yes | the application that found the problem: on CloudHub, the name that you gave it there, such as `tenavu-payments-app` |
| `errors` | no | [the fields that are wrong](your-own-errors.md#say-which-field-is-wrong) |
| `causes` | no | the failed routes of a `scatter-gather` or a `parallel-foreach`, at most 20 |
| `causes_omitted` | no | how many more routes failed |

The format of this body follows the [contract](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md#3-error-body) of the family.

The `Retry-After` header goes to the client when the other system sent a valid one with a 429 or a 503, and your answer is also a 429 or a 503.

### What can come from inside

The client never gets the description that Mule gives to an error, the raw body of the system you called, or a stack trace. Three texts do go out, because you chose them:

- the `description` of your own `raise-error`. Secrets in known formats are masked first;
- the items of `tenavuErrorList`. These are not masked;
- the problem of an API [that you trust](another-api.md).

This is true for the failures that the handler receives, on a listener that has the error block.

## What the log gets

One line of JSON for each failure, on the log4j2 logger `tenavu.logger.error`. It is `ERROR` for a status of 500 or more, and `WARN` below that. To take only these lines to a tool of yours, use that name in [your Log4j configuration](../logger/send-the-events.md#in-your-own-log-tool).

| Field | Always | What it is |
|---|---|---|
| `timestamp` | yes | when, in UTC |
| `severity_text`, `severity_number` | yes | `ERROR` and 17, or `WARN` and 13 |
| `body` | yes | `Error handled` |
| `service.name` | yes | the application, by the same name as `origin` |
| `service.version` | no | `tenavu.service.version` |
| `deployment.environment.name` | yes | `tenavu.environment.name` |
| `tenavu.api.layer` | no | `tenavu.api.layer` |
| `tenavu.contract.version` | yes | `1.0` |
| `tenavu.correlation_id` | yes | the id that the client also has |
| `tenavu.trace_point` | yes | `error` |
| `error.type` | almost | the Mule error type |
| `tenavu.component.path` | no | the processor that failed |
| `code.file.path`, `code.line.number` | no | the file and the line of that processor |
| `tenavu.problem.type` | yes | the `type` in the answer |
| `tenavu.problem.code` | no | the `code` in the answer |
| `http.response.status_code` | no | the status, when the flow started in an HTTP listener |
| `tenavu.masked_fields` | no | the fields that were masked |

It never has a message, a body or a stack trace. For those, [use it with tenavu-logger](with-logger.md).

To have these events in the log tool of your company too: [Send the events somewhere else](../logger/send-the-events.md).
