# Configuration

## The global element

It is required, once for each application:

{{config-small}}

| Field | Default | What it does |
|---|---|---|
| `name` | Required | The name for `config-ref` |
| `releaseUserId` | `false` | With `true`, the line has [the user](who-did-it.md#the-person). With no expression, but it accepts a `${property}` |

## The properties

They are the same ones of tenavu-logger and tenavu-errors:

| Property | Default | What it does |
|---|---|---|
| `tenavu.environment.name` | Required | The environment, such as `dev` |
| `tenavu.service.version` | Not written | The version of your application |
| `tenavu.api.layer` | Not written | `experience`, `process` or `system` |

## The step

`tenavu-audit:audit` writes one line. It returns nothing, and it does not change the payload, the attributes or the variables.

| Field | Required | What it is |
|---|---|---|
| `config-ref` | yes | The global element |
| `action` | yes | What was done. `UPDATE` becomes `update` |
| `resourceType` | yes | The kind of record. `Purchase Order` becomes `purchase_order` |
| `outcome` | yes | `success`, `failure` or `denied`, in lowercase |
| `resourceId` | no | The number of the record, with at most 128 characters |
| `businessKey` | no | The order or payment that the request is about, with at most 128 characters |
| `clientId` | no | The client. The default is the header `client_id` |
| `userId` | no | The person. `[REDACTED]` until you allow it |
| `message` | no | A sentence of yours. The default is the action and the kind of record, such as `cancel order` |

`resourceId` and `businessKey` are written whole or not at all. One that looks like a card number, an e-mail or a phone is left out, and `tenavu.masked_fields` says so.

## Mistakes that stop the deployment

| Mistake | Message |
|---|---|
| No environment | `tenavu-audit: tenavu.environment.name is not set` |
| Another layer | `tenavu-audit: tenavu.api.layer must be experience, process or system` |

A step with no `outcome`, or an application with no global element, does not deploy either.

## Loggers

| Logger | What goes there |
|---|---|
| `tenavu.audit` | The lines, at `INFO` |
| `com.tenavu.audit` | The warning when [a line was not written](three-outcomes.md#it-never-breaks-your-flow) |
