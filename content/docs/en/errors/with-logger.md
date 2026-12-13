# Use it with tenavu-logger

Alone, this connector writes a short event: the type and the status. With [tenavu-logger](../logger/index.md) in the application, the logger writes the event, and it also has the error message, the causes and the body of the system you called over HTTP, all masked. For a database error or a SOAP fault the message stays out, because it can repeat your data.

## 1. Leave the event to the logger

{{config-logger}}

With `loggerWritesEvent="true"`, tenavu-errors writes no event.

## 2. Log the error in your handler

Step 3 of this handler is the only difference from [the one without the logger](existing-application.md#2-use-the-connector-in-your-error-handler):

{{handler-logger}}

- `firstHandling` is true only the first time a failure is handled, so there is one event for each failure.
- The `try` is there so that a log that fails never changes the client's answer.

## If the two do not match

| You have | What happens |
|---|---|
| the logger, and no `loggerWritesEvent` | tenavu-errors writes its short event |
| no logger, and `loggerWritesEvent="true"` | It deploys with a warning, and no event is written |

You can also [import this handler](shipped-handler.md), ready made.
