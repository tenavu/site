# Operations

The connector has two operations. Both need the namespace `http://tenavu.com/schema/mule/tenavu-errors` and a `config-ref`.

## handle

Decides the answer to an error, and writes its event. Use it in your [global error handler](existing-application.md#2-use-the-connector-in-your-error-handler). It never fails: when something goes wrong inside it, the answer is a 500 and one warning is written.

```xml
<tenavu-errors:handle config-ref="Tenavu_Errors_Config" target="handled"/>
```

**Input**

| Parameter | Type | Default | What it is |
|---|---|---|---|
| `config-ref` | reference | required | the configuration |
| `error` | Mule error | `#[error]` | the error to handle |
| `errors` | list of objects | `#[vars.tenavuErrorList]` | the items of the `errors` member |
| `target`, `targetValue` | Mule's own | the payload | where the result goes |

**Output**

| Field | Type | What it is |
|---|---|---|
| `status` | number | the HTTP status for the client |
| `body` | text | the problem, as JSON |
| `headers` | object | `Retry-After`, or empty |
| `answersHttp` | true or false | the execution started in an HTTP listener |
| `firstHandling` | true or false | this is the first time this failure is handled |

A failure in a private flow can be handled there and again in the flow that called it. Only the first has `firstHandling` true, and only that one writes the event. With `loggerWritesEvent="true"` nothing is written: log it yourself when `firstHandling` is true.

**Errors:** none.

## read-composite

Finds the parts of a Salesforce composite response that failed. See [how to use it](salesforce-composite.md).

```xml
<tenavu-errors:read-composite config-ref="Tenavu_Errors_Config" target="composite"/>
```

**Input**

| Parameter | Type | Default | What it is |
|---|---|---|---|
| `config-ref` | reference | required | the configuration, whose table decides each cause |
| `response` | object, JSON text or stream | `#[payload]` | the composite response |
| `target`, `targetValue` | Mule's own | the payload | where the result goes |

**Output**

| Field | Type | What it is |
|---|---|---|
| `outcome` | text | `success`, or `partial` when any part failed |
| `causes` | list of objects | the first 20 parts that failed |
| `causesOmitted` | number | how many more failed |
| `failedStatuses` | list of numbers | the status of every part that failed |

Each cause has `type`, `title`, `status`, `detail` and `origin`, and `code` when your row has one. It also has Salesforce's `referenceId`, and its `errorCode` as `upstreamCode`. An `errorCode` with anything but letters, digits and `_`, or with more than 80 characters, is left out.

**Errors**

| Type | When |
|---|---|
| `TENAVU-ERRORS:INVALID_COMPOSITE` | the value is not a composite response |
