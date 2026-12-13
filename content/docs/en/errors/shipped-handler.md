# Import the ready handler

The usual way is to [use the connector in your own error handler](existing-application.md#2-use-the-connector-in-your-error-handler), where you and your team can see it. The connector also brings that handler ready made, and you can import it in its place:

```xml
<import file="tenavu/errors.xml"/>
<configuration defaultErrorHandler-ref="tenavu-errors"/>
```

With tenavu-logger in the application, import `tenavu/errors-with-logger.xml` instead. Never import both: they declare the same names.

The rest is the same: your `errors.yaml`, the property and the listener block.

## What you are importing

{{shipped}}

`tenavu/errors-with-logger.xml` does the same, and then calls `tenavu-logger:log` once for each failure.

## The names it declares

| Name | What it is | Where you use it |
|---|---|---|
| `tenavu-errors` | the global error handler | `defaultErrorHandler-ref` of `<configuration>` |
| `tenavu-errors-on-error` | one `on-error-propagate` | last item of a flow's own `<error-handler>`, with `<on-error ref>` |
| `tenavu-errors-config` | the configuration | `config-ref` of [the operations](operations.md) |

Remove your own `<tenavu-errors:config>` and your own global handler when you import it.

## If the import does not match

| You have | What happens |
|---|---|
| the logger, and `tenavu/errors.xml` | It deploys. A warning tells you to import the other file |
| no logger, and `tenavu/errors-with-logger.xml` | It does not build or deploy |
