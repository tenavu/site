# Configuration

A wrong value stops the deployment, and the message names the property. A wrong value in the global element shows up at the first event, as a warning in the log, and no event is written. An empty `environmentName` does the same. These fields take a text or a property, and not an expression.

## The global element

{{config}}

Every field is optional when its property is set. If you fill both with different values, no event is written and a warning says which one.

| Field | Property |
|---|---|
| `environmentName` | `tenavu.environment.name` |
| `serviceVersion` | `tenavu.service.version` |
| `apiLayer` | `tenavu.api.layer` |
| `payloadEnabled` | `tenavu.payload.enabled` |
| `logHeaders` | `tenavu.log.headers` |
| `summaryEnabled` | `tenavu.summary.enabled` |
| `businessKeyAdopt` | `tenavu.business_key.adopt` |

## What each event says

| Property | Default | What it does |
|---|---|---|
| `tenavu.environment.name` | Required | The environment, such as `dev` |
| `tenavu.service.version` | Not written | The version of your application |
| `tenavu.api.layer` | Not written | `experience`, `process` or `system` |
| `tenavu.summary.enabled` | `true` | The end of a flow has [a summary](the-event.md#the-summary) |
| `tenavu.business_key.adopt` | `true`, and `false` in the `experience` layer | Accepts the [business key](find-a-call.md#give-the-key-once) that comes in a request |

## Automatic events

| Property | Default | What it does |
|---|---|---|
| `tenavu.trace.flows.enabled` | `false` | Writes the start and the end of each flow |
| `tenavu.trace.flows.exclude` | None | Flows with no automatic start and end. Their calls are still written |
| `tenavu.trace.calls.enabled` | `false` | Writes each call to another system |
| `tenavu.trace.calls.connectors` | All | `http`, `wsc`, `db`, `jms`, `vm`, `anypoint-mq`, `sftp`, `file` |
| `tenavu.trace.peers.<configuration>` | Not written | The name of the system that this configuration calls |

## Data

| Property | Default | What it does |
|---|---|---|
| `tenavu.policy.mode` | `default` | With `strict`, only the fields of `allow` can be read |
| `tenavu.policy.hash_key` | None | The key of `hash`. A secret. It can also come from MuleSoft's Secure Configuration Properties module, as `secure::tenavu.policy.hash_key`. We did not test that |
| `tenavu.payload.enabled` | `false` | Lets a `DEBUG` event have the payload |
| `tenavu.log.headers` | `content-type`, `accept`, `user-agent`, `x-correlation-id` | The headers that a `DEBUG` event has. Your list replaces this one. One that is always protected, such as `authorization`, is never written |

## One request in detail

| Property | What it does |
|---|---|
| `tenavu.debug.client_ids`, `tenavu.debug.business_keys`, `tenavu.debug.correlation_ids` | [What to follow](debug-one-request.md) |
| `tenavu.debug.until` | When it ends, at most 24 hours ahead |

## Files

| File | What it is |
|---|---|
| `tenavu/policy.yaml` | [The policy](protect-your-data.md) of the application |
| `tenavu/policies/<name>.yaml` | A policy of the company, used with `extends` |
| `tenavu/packs/<name>.yaml` | A list of names, used with `packs`. Its name needs a `-` |

## Levels

{{levels}}

A level here only lets an event pass. The `level` of the step says how it is written, so `DEBUG` details need a step with `level="DEBUG"`, or [a debug session](debug-one-request.md).
