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
- The simulated card processor of the example takes 5 seconds to answer a `"simulate": "timeout"`, and holds the replica meanwhile. With 0.1 vCore, wait a little after it, or the next call can also get a 504.

## What was tested

- **The example, on CloudHub 2.0, with Mule 4.9.17 and Java 17, on 13 December 2026.** Deployed with Maven, with one replica of 0.1 vCore. The declined card, the timeout, the failure of the card processor and the amount over the limit gave the answers of [Your first handled failure](first-application.md#try-other-failures). The log had no card number.
- **The three applications** of [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers), on CloudHub 2.0, with Mule 4.9.17 and Java 17, on 10 December 2026: their 12 scenarios. Each API called the next one by its public host, with `HTTPS` and port 443.
- **Mule 4.13.2, on CloudHub 2.0:** one application and one failure, a 401 from the system below. It got the 500 of [the table](error-table.md).
- **Mule 4.9.0 Community Edition:** the connector's own tests, and the example.

## What was not tested

- Runtimes other than 4.9 and 4.13.2. Most tests ran on 4.9; on 4.13.2, only one case, on CloudHub 2.0.
- A run in Anypoint Studio or in Anypoint Code Builder: none is recorded.
- Flows that start from a topic, and errors raised by a source.
- `read-composite` with a real Salesforce organisation.
- The [internal endpoint](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths) that an application has in a private space.

## The same for the three connectors

- [The time they add to a call](../connectors/time.md).
- [What to look at when something is missing](../connectors/index.md).
- [How to remove one](../connectors/remove.md).
