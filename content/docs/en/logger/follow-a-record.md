# Follow one order

A correlation id finds one request. A business key finds everything about one order: the request that created it, the message that settled it the next day, and the two failures in between.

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

## Search for it

On CloudHub, search the log of each application for the key. To see all of them in one search, [send the events to one place](send-the-events.md).
