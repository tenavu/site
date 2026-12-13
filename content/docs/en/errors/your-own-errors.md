# Define your own errors

Your errors go in one YAML file of your application:

```text
src/main/resources/tenavu/errors.yaml
```

The file is optional. With no file, the [default table](error-table.md) answers. The path has to be exactly this one: a file with another name or in another folder is not read, and nothing warns you.

## Give an error a status and a code

Raise an error with a type of your own. This is the limit of [the example](first-application.md):

{{over-limit}}

Then add a row for that type:

{{over-limit-row}}

The client gets a 422 with that title and code. The `description` of your `raise-error` becomes the `detail`, so write it for the client.

An error of a connector can get a name of yours too, with an `error-mapping`. Here a 403 of the card processor becomes `PAYMENT:DECLINED`:

{{mapping}}

> **Without the row, your error is a 500.** The connector cannot guess what `PAYMENT:OVER_LIMIT` means. The client gets `Internal error`, still with your description as the `detail`.

## Change a default answer

A row can also be a type of Mule or of a connector, a status that another system answered, or `ANY` for everything else:

```yaml
tenavu_errors: 1
rows:
  "*:TIMEOUT":
    status: 503
    slug: payments-slow
    code: PAY-SLOW
  409:
    status: 409
    slug: already-changed
    title: The payment has changed
  ANY:
    status: 500
    slug: unexpected
    title: Unexpected error
```

- Put quotes around a key that starts with `*`. Without them it is not valid YAML, and the application does not deploy.
- `ANY` does not replace the defaults. A timeout is still a 504 until you change the timeout.
- A default slug, such as `not-found`, keeps its status and title. To change them, use a slug of your own.

Every field and rule is in [the error table](error-table.md).

## Share the rows of your company

The common rows go in a file of their own, and each application names it in `extends`:

```yaml
tenavu_errors: 1
extends: [acme-errors]
rows:
  PAYMENT:OVER_LIMIT:
    status: 422
    slug: payment-over-limit
```

That name is the file `tenavu/errors/acme-errors.yaml`. In the example it is in the project, so that you can read it:

{{company}}

A real company publishes it once, in a jar with the same path, and each application depends on that jar.

The rows of the application win. If the file is not there, the application does not deploy, and the message says which file is missing.

## Say which field is wrong

Set `tenavuErrorList` before you raise the error, as [the limit above](#give-an-error-a-status-and-a-code) does, and the problem gets an `errors` list:

```json
"errors": [
  { "detail": "must be at most 1000", "pointer": "/amount" }
]
```

Each item needs a text `detail`, and can have a text `pointer`, `parameter` or `header`. Anything else is left out. These texts go to the client as you wrote them and are **not** masked.
