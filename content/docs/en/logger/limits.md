# Limits

## What it does not do

- It does not keep, send or draw anything. It writes to the log of your application, and [your log configuration](send-the-events.md) decides where that goes.
- It does not change a call: the [business key](follow-a-record.md) goes to the next application only if you add the header.
- It does not mask the normal `logger` of Mule, or the log of other connectors.

## What masking can miss

- a secret under a name that is not on the list, such as `newPassword` or `authToken`
- a free text with personal data that has no known format
- a card number next to other digits, or split in an unusual way
- a parameter of the query string, at `DEBUG`, with a name that only your policy hides
- the message of an error that you copied into another one, with `raise-error`
- the message of a file error, when it names the path
- the correlation id, which is never masked. Do not accept personal data in it

It can also hide too much: a date after a `+` can look like a phone number.

## Sizes

- An event has at most 7168 bytes. [What leaves first](the-event.md#size).
- A content or a payload over 1 MiB is not read, and the event says `[REDACTED]`.
- XML and CSV are not read as `content`. They are `[REDACTED]`.
- A stream that can be read only once is not read, so that your flow can still read it.

## Automatic events

- They have no `trace_id`.
- A `log` inside an `async` block that ends after the flow can write a second end.
- They use a way of Mule that MuleSoft does not document, so a new version of Mule could stop them with no error. [How to check](automatic-events.md#check-that-it-is-on).

## Memory

The connector remembers up to 10,000 requests at a time, for their time and their business key. Above that, the ones not used for the longest time lose those two fields.

## What was not tested

- A commercial log tool at the end of [the path](send-the-events.md#what-was-tested).
- Anypoint MQ, Kafka, AMQP, IBM MQ and batch with a business key.
- The automatic events of calls to Anypoint MQ and SFTP.
- A debug session outside Mule 4.9.0 and, on CloudHub, 4.9.24.
- An application inside a Mule domain.
- A run in Anypoint Studio or in Anypoint Code Builder: none is recorded.
- Versions of Mule other than 4.9.0, 4.9.17, 4.9.24, 4.10.5, 4.11, 4.12.6 and 4.13.2.

## The same for the three connectors

- [The time they add to a call](../connectors/time.md).
- [What to look at when something is missing](../connectors/index.md).
- [How to remove one](../connectors/remove.md).
