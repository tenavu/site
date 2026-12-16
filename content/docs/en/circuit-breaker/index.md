# tenavu-circuit-breaker

A connector that stops your Mule application from calling a system that keeps failing. When too many of the last calls failed, it opens the circuit: for a while the call is not made, and your flow gets an error at once. Then one test call decides whether the circuit closes again.

This is the answer a client got while the circuit around the card processor of the example was open:

{{answer}}

The card processor was not called. Recorded in the example's MUnit test, on Mule Community Edition 4.9.1.

## When to use it

Use it around a call to another system that your client waits for, when that system can be down or slow for a while: an HTTP call to a backend, for example. With the circuit open, the client gets an answer at once instead of waiting for a timeout, and the system gets time to recover.

It is not for a batch or a queue consumer that can try again later. There, a retry with a wait is enough.

It works alone. With [tenavu-errors](../errors/index.md), the open circuit gets its own answer. With [tenavu-logger](../logger/index.md), the event of the call says that the circuit was open.

## What do you want to do?

| I want to | Read |
|---|---|
| use it in my application | [Add it to your application](install.md) |
| give the client a clear answer when the circuit is open | [Answer when the circuit is open](when-open.md) |
| decide when it opens and for how long | [Choose the numbers](numbers.md) |
| look up a parameter | [Parameters](parameters.md) |
| know what it does not do, and what happens between replicas | [Limits](limits.md) |

## What it needs

| | |
|---|---|
| Maven coordinates | `com.tenavu:tenavu-circuit-breaker-connector`, classifier `mule-plugin` |
| Version | `2.1.0`, on Maven Central |
| Mule runtime | 4.9.1 or later |
| Java | 17 |
| XML namespace | `http://tenavu.com/schema/mule/tenavu-circuit-breaker`, prefix `tenavu-circuit-breaker` |
| Licence | Apache-2.0 |
