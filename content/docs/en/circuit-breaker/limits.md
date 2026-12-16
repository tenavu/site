# Limits

## What it does not do

- It does not try the call again. Use the retry of the connector you call, or `until-successful`.
- It does not set a time limit on the call. Set it on the connector you call: a call that waits counts only when it ends.
- It does not give a fallback answer. Your error handler does.
- It writes no log of its own. With [tenavu-logger](../logger/index.md), the event of the call has the error.
- The place where the state is kept cannot be changed.

## Between replicas

By default, CloudHub 2.0 does not share the persistent Object Store between the replicas of an application: each replica keeps its own circuits, and each one opens only after its own failures. The replicas share it when the application runs with [Object Store v2](https://docs.mulesoft.com/object-store/osv2-guide) or in [Runtime Cluster Mode](https://docs.mulesoft.com/cloudhub-2/ch2-clustering), both set on the deployment; then a circuit opened by one replica is open for the others. Object Store v2 needs version 2.1.1 or later: with 2.1.0, every call through the scope fails there.

With the state shared, two limits follow from the connector's design. They come from the runtime's local store and from runs on the default deployment, and were not measured with Object Store v2 or in Runtime Cluster Mode:

- **No lock between replicas.** Two replicas that write the same key at about the same time can overwrite each other: the last one wins.
- **The first write of a key.** If two replicas write a key for the very first time at the same moment, each can keep its own copy. In a test with 2 replicas, two first calls at the same time gave no error, and afterwards the circuit needed 8 failures to open instead of 5. That fits this limit, and it also fits a separate state per replica.

[How these were found](https://github.com/tenavu/tenavu-circuit-breaker#limits-of-shared-state), in the repository of the connector.

## The time it adds

Each call that goes through reads and writes the Object Store twice; a blocked call, once. On CloudHub 2.0, with 2 replicas of 0.1 vCore and no other load, that added 5.6 ms to the median call. [How it was measured](https://github.com/tenavu/tenavu-circuit-breaker-demo/blob/2d69847/evidence/BRU-58/latency-summary.md). It was measured with the same code before the connector joined tenavu, when it was named `mule4-circuit-breaker`.

## What was tested

- **Mule 4.9.1 Community Edition:** the connector's own tests, the example's test of a circuit that opens and closes, and [whole applications](../contribute/tests.md): an error outside the list, two keys that do not affect each other, a failed test call that opens the circuit again, and the scope with no global element.
- **On CloudHub 2.0, with 2 replicas, on 25 September 2026:** the time above. Each replica blocked calls only after its own fifth failure, which is what a separate state per replica gives, so that run does not show that the state is shared. This ran with a 1.x version of `mule4-circuit-breaker`, the same code under its old names. [The evidence](https://github.com/tenavu/tenavu-tests/tree/main/evidence/circuit-breaker-cloudhub-2).
- **On CloudHub 2.0, with 2 replicas, on 16 December 2026:** with version 2.1.0, each replica kept its own state by default, and the state was shared in Runtime Cluster Mode; with Object Store v2, every call failed. With version 2.1.1 and Object Store v2, the state was shared: one replica blocked calls after failures the other had seen. [The evidence](https://github.com/tenavu/tenavu-tests/tree/main/evidence/circuit-breaker-replicas-2-1-0).

## What was not tested

- The four tenavu connectors together on CloudHub.
- The time the connector adds with Object Store v2 or in Runtime Cluster Mode.
- Many replicas under load at the same time.

## The same for every connector

- [What to look at when something is missing](../connectors/index.md).
- [How to remove one](../connectors/remove.md).
