# The audit line

One line of JSON, always at `INFO`, also when the action was refused. This one is from CloudHub 2.0:

{{line-all}}

## The fields

| Field | Always | What it is |
|---|---|---|
| `timestamp` | yes | when, in UTC |
| `severity_text`, `severity_number` | yes | `INFO` and 9 |
| `body` | yes | your `message`, or the action and the kind of record |
| `otel.event.name` | yes | `tenavu.audit`. Use it to separate the audit from the rest |
| `service.name` | yes | the application |
| `service.version` | no | the version of the application |
| `deployment.environment.name` | yes | the environment |
| `tenavu.contract.version` | yes | `1.0`, the version of this format |
| `tenavu.correlation_id` | yes | the id of the request |
| `tenavu.api.layer` | no | `experience`, `process` or `system` |
| `tenavu.business.key` | no | the order or payment that the request is about |
| `tenavu.audit.client.id` | yes | the client, or `anonymous` |
| `tenavu.audit.action` | yes | what was done |
| `tenavu.audit.resource.type` | yes | the kind of record |
| `tenavu.audit.resource.id` | no | the number of the record |
| `tenavu.outcome` | yes | `success`, `failure` or `denied` |
| `user.id` | no | the person, or `[REDACTED]` |
| `tenavu.masked_fields` | no | what was hidden or left out |
| `tenavu.truncated` | no | the line has more than 7168 bytes, and a tool may cut it |

The format is in the [contract](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md#4-audit-event), shared by the three connectors.

## You cannot add a field

The fields are the same in every application, so that one search works in all of them. When you need more, such as the amount or the branch of a payment, put it in [a log event](../logger/the-event.md#fields-that-you-fill) next to the audit. The correlation id joins the two.

## What is hidden

- **In the message:** passwords, tokens, card numbers, e-mails, phones and other known formats become `[REDACTED]`.
- **In the number of a record:** nothing is hidden in part. If it looks like one of those, the field is left out.
- **The user:** always hidden, until [you allow it](who-did-it.md#the-person).
