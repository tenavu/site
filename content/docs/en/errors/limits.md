# Limits

## What it does not do

- It does not retry, open a circuit, notify anyone or send to a dead letter queue.
- It does not translate the messages.
- It does not read a data policy of your company (`tenavu/policy.yaml`).
- Alone, its event has no message, no causes and no body. [The logger](with-logger.md) adds them.

## At the edges

- The body of another system is read only up to 1 MiB, and only when Mule can read it again. Otherwise nothing of it goes up.
- When an `error-mapping` changes the type on the way up, the event describes the first type. The client can get the answer of the second.
- When a route of a `scatter-gather` calls a private flow, its failure writes one event there, and the `scatter-gather` writes another. With the call directly in the route, there is only the one of the `scatter-gather`.
- After 10,000 other failures, one that is handled again is written again.

## Where it was tested

- **CloudHub 2.0:** the example, and three applications that call each other, on Mule 4.9.17. [What ran there](cloudhub.md#what-was-tested-there).
- **Mule 4.13.2, on CloudHub 2.0:** one application and one failure, a 401 from the system below. It got the 500 of [the table](error-table.md).
- **Mule 4.9.0 Community Edition:** the connector's own tests, and the example.

## What was not tested

- Any other runtime after 4.9.
- A run in Anypoint Studio or in Anypoint Code Builder: none is recorded.
- Flows that start from a topic, and errors raised by a source.
- `read-composite` with a real Salesforce organisation.

## The same for the three connectors

- [The time they add to a call](../connectors/time.md).
- [What to look at when something is missing](../connectors/index.md).
- [How to remove one](../connectors/remove.md).
