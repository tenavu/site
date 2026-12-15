# Limits

## What it does not do

- It does not store the lines, sign them, or guarantee that they arrive. [What to do about it](keep-the-lines.md).
- It does not check who the caller is. [Who does](who-did-it.md#where-the-client-comes-from).
- It does not record the values before and after a change.
- It does not find out by itself that something was refused. You write the outcome.
- It does not read the user from a token, or the client from an API Manager policy.
- It does not read a data policy of your company (`tenavu/policy.yaml`), as tenavu-logger does.
- It has no `trace_id`. Use the correlation id.

## At the edges

- Each time the step runs, it writes a line. An action that is tried three times can have three.
- A `resourceId` or `businessKey` that comes from a stream that can be read only once is left out, so that your flow can still read it.
- A message of more than 500 characters is cut, with `...` at the end.
- A line of more than 7168 bytes is written whole, with `tenavu.truncated`.

## What was tested

- **On CloudHub 2.0, with Mule 4.9.17 and Java 17, on 13 December 2026:** the example, with a declined card, and the three test APIs. The process and the system ones recorded audit lines, with the three outcomes: an order created, a cancellation that came too late, and a credential that was not accepted.
- **On CloudHub 2.0, with Mule 4.13.2, on 13 December 2026:** the lines of one call went to another application of ours, and the audit line was with them.
- **Mule 4.9.0 Community Edition:** the connector's own tests, and the example.

## What was not tested

- A commercial log tool at the end of the path.
- The searches of [Find who did something](find-a-line.md) on the screen of Runtime Manager. We read the log through its API.
- The volume of a real application.

## The same for the three connectors

- [The time they add to a call](../connectors/time.md).
- [What to look at when something is missing](../connectors/index.md).
- [How to remove one](../connectors/remove.md).
