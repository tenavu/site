# Remove a connector

The connectors live inside your application and keep nothing outside it. To remove one, take out its steps and its dependency. The lines that are already in your log stay there.

## In any of them

1. Remove the steps of the connector from your flows, and its global element.
2. Remove its `xmlns` and its pair in `xsi:schemaLocation`.
3. Remove its dependency from the `pom.xml`.
4. Remove its properties. Keep `tenavu.environment.name`, `tenavu.service.version` and `tenavu.api.layer` while one of tenavu-logger, tenavu-errors and tenavu-audit is there: the three read them.

Mule's correlation ID does not come from the connectors, so it goes on.

## tenavu-errors

- Put your own error handler in the place of the global one, and your own `<http:error-response>` in each listener. Without them, the client gets Mule's error text, which can have an internal address. Change the `<on-error ref>` of the flows that use the global handler too, and remove the `<import>` of the ready handler, if you have it.
- Remove `tenavu/errors.yaml`.
- If tenavu-logger stays, [log the error in your own handler](../logger/install.md#5-write-the-errors). Keep the status of the answer in the variable `httpStatus`, so that [the end of the flow](../logger/operations.md#how-an-end-is-decided) says the right one. Remove `tenavuErrorStatus` from your handlers, because it wins over `httpStatus`.
- Tell your clients first: the body of the errors changes, and some statuses too.

## tenavu-logger

- Remove the scope `log-request` and keep the call that is inside it. If the scope has a `target`, move it to the call: without it, the answer takes the place of your payload.
- Remove `TenavuLogger::` from the headers of your calls and from the properties of your JMS messages. The next application stops receiving the order number.
- Remove `tenavu/policy.yaml`. Remove the loggers `tenavu.logger` of your `log4j2.xml` only if tenavu-errors does not stay: it writes its event to `tenavu.logger.error`.
- If tenavu-errors stays, remove `loggerWritesEvent="true"` and the step that logs the error. With that field, [no event is written](../errors/with-logger.md#if-the-two-do-not-match). If you import the ready handler, [import `tenavu/errors.xml` instead](../errors/shipped-handler.md).
- Change the searches and alerts that read its fields.

## tenavu-audit

- Nothing records who did what any more. Ask who uses those lines before you remove it.
- Remove the logger `tenavu.audit` of your `log4j2.xml`, if you have one.

## tenavu-circuit-breaker

- Remove the scope `execute` and keep the call that is inside it. The calls are made again even when the other system keeps failing.
- Remove the row of `TENAVU-CIRCUIT-BREAKER:OPEN` from `tenavu/errors.yaml`, and the properties of its numbers.
