# Follow one order

A correlation id finds one request. A business key finds everything about one order: the request that created it, the message that settled it the next day, and the two failures in between.

## Give the key once

At the start of the flow that receives the request:

{{start}}

From there, every event of that execution has it, in `tenavu.business.key`: in the flows it calls, in the error handler, and in each call.

Use the number of a record, never personal data. If the key looks like a card number or an e-mail, it is not written. A long number is safer with a letter before it, such as `O-1042`.

## Send it to the next application

The key does not travel by itself. Add one header to the call:

```xml
<http:headers>#[TenavuLogger::businessHeaders(vars.request.orderId)]</http:headers>
```

This line is in the call of [the example](outbound-calls.md). If the other application has the connector, its events have the same key, and you write nothing there.

For a message on JMS, use `TenavuLogger::businessProperties(…)` in the properties of the message.

## Who can send you a key

An application accepts the key that comes in the request, unless its layer is `experience`: the callers of that one are outside your company. Change it with `tenavu.business_key.adopt`.

## Search for it

On CloudHub, search the log of each application for the key. To see all of them in one search, [send the events to one place](send-the-events.md).
