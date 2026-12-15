# Find a call or an order

A correlation id finds one request. A business key finds everything about one order: the request that created it, the message that settled it the next day, and the two failures in between.

## Find one request

1. Open the logs of the application in Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs).
2. Search for the correlation id. With [tenavu-errors](../errors/index.md), every error answer has it, in `correlationId`. Mule also accepts the one that the client sends in `X-Correlation-ID`.

This is a declined payment there, shortened:

{{event-error}}

| To find | Search for |
|---|---|
| one request | its `tenavu.correlation_id` |
| everything about one order | its [business key](#give-the-key-once) |
| the failures | the message of your error event, such as `"Error handled"` in the example |
| one type of failure | the type, such as `"HTTP:TIMEOUT"` |

Keep the quotes: in [the search of Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax), a colon has a meaning of its own.

Each application has its own log. CloudHub keeps 100 MB or 30 days of it, the first that comes. To search many at once, use the [log search of Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs), which needs an Advanced or Titanium subscription, or [send the events to a tool of your own](send-the-events.md).

You do not need traces to follow a request: use the correlation id. [What a trace is, and where it is](send-the-events.md#and-the-traces).

Is the log empty? [When something is missing](../connectors/index.md#the-events-are-gone) says what to check.

## Give the key once

At the start of the flow that receives the request:

{{start}}

From there, every event of that execution has it, in `tenavu.business.key`: in the flows it calls, in the error handler, and in each call.

Give it in the flow that has the source. With APIkit, give it in the flow of the endpoint and turn on the [automatic events](automatic-events.md), as the example does: without them, the main flow and its end do not have the key. Only a `server.start` or a `consumer.start` step takes one.

## What can be a key

- The number of a record, never personal data. If it looks like a card number or an e-mail, it is not written.
- A text or a whole number, with at most 128 characters. A longer one is left out, and not cut.
- A long number is safer with a letter before it, such as `O-1042`.

## Send it to the next application

The key does not travel by itself. Add one header to the call:

{{headers}}

This line is in the call of [the example](outbound-calls.md). The header is `x-tenavu-business-key`. To send headers of your own too, join them with `++`. If the other application has the connector, it takes the key when it logs the start of the request: with a `server.start` step, or with the [automatic events](automatic-events.md). From there, its events have the same key.

For a message on JMS, use `TenavuLogger::businessProperties(…)` in the properties of the message. It sends `tenavu_business_key`. The other application takes it at `consumer.start`, or with the automatic events. A VM queue cannot carry the key: give it again at the `consumer.start`.

A key with a comma or an accent, or one that looks like a card number or an e-mail, is not sent: the function gives an empty object. The function does not know [your policy](protect-your-data.md), so never use as a key a value that only your policy hides.

## Who can send you a key

An application accepts the key that comes in the request, unless its layer is `experience`: the callers of that one are outside your company. Change it with `tenavu.business_key.adopt`. A `businessKey` that you give always wins. A header that comes twice is not accepted.

## Search for the key

Search the log of each application for the key. To see all of them in one search, [send the events to one place](send-the-events.md).
