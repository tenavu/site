# Configuration

## Properties

Set them in a properties file that the application loads, or in the Properties tab [on CloudHub](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). The tab wins over the file. A system property works too.

| Property | Required | Default | What it does |
|---|---|---|---|
| `tenavu.environment.name` | yes | | The environment in each event, such as `dev` or `prod` |
| `tenavu.service.version` | no | not written | The version of your application in each event |
| `tenavu.api.layer` | no | not written | `experience`, `process` or `system` |
| `tenavu.errors.type_base` | no | `urn:tenavu:problem:` | The start of the `type` of each problem. An absolute URI |
| `tenavu.errors.trusted_type_bases` | no | none | The APIs of yours [whose errors can reach your client](another-api.md). Commas between them, and each ends in `/` or `:` |

The name of the application, in `origin` and in `service.name`, is Mule's own `app.name`.

## Files

| File | Who writes it | What it is |
|---|---|---|
| `src/main/resources/tenavu/errors.yaml` | you, optional | [Your errors](your-own-errors.md) |
| `tenavu/errors/<name>.yaml` in a jar | your company, optional | Rows that many applications share |
| `tenavu/errors.xml`, `tenavu/errors-with-logger.xml` | in the connector, optional | [A ready handler to import](shipped-handler.md) |

## The configuration element

One for each application, with your other global elements:

{{config}}

| Attribute | Type | Default | What it does |
|---|---|---|---|
| `name` | text | required | The name for `config-ref` |
| `loggerWritesEvent` | `true` or `false`, with no expression | `false` | When `true`, the connector writes no event, because the logger does |

## Variables

| Variable | Who sets it | What it holds |
|---|---|---|
| `tenavuErrorStatus` | the handler | the HTTP status, a number |
| `tenavuErrorBody` | the handler | the problem, as `application/problem+json` |
| `tenavuErrorHeaders` | the handler | an object with `Retry-After`, or empty |
| `tenavuErrorList` | you, optional | the items of [the `errors` member](your-own-errors.md#say-which-field-is-wrong) |

They stay set after an `on-error-continue`. If the flow goes on, remove them, or a later failure can send an old value.

## Mistakes that stop the deployment

The connector checks its settings when the application starts. The deployment fails, and the log has the message:

| Mistake | Message |
|---|---|
| No environment | `tenavu-errors: tenavu.environment.name is not set` |
| Another layer | `tenavu-errors: tenavu.api.layer must be experience, process or system` |
| A base that is not an absolute URI, such as `errors` | `tenavu-errors: tenavu.errors.type_base must be an absolute URI` |
| A trusted base with the wrong end | `tenavu-errors: tenavu.errors.trusted_type_bases: every base must end in / or :` |
| A key with `*` and no quotes | `tenavu/errors.yaml: it cannot be read as YAML`, and the kind of the error |
| A status that is not allowed | `tenavu/errors.yaml: row PAYMENT:OVER_LIMIT: status must be from 400 to 599 and not 408` |
| A default slug with another status | `tenavu/errors.yaml: row PAYMENT:OVER_LIMIT: the slug conflict has a fixed status and title; use a slug of your own to change them` |
| A catalog that is not there | `tenavu/errors/acme-errors.yaml: named by tenavu/errors.yaml and not on the classpath` |

Two mistakes do **not** stop it: a listener without [the error block](existing-application.md#3-replace-the-error-response-of-each-listener), and a table in the wrong folder.
