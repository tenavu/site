# Limits

## What it does not do

- It does not try the call again. Use the retry of the connector you call, or `until-successful`.
- It does not set a time limit on the call. Set it on the connector you call: a call that waits counts only when it ends.
- It does not give a fallback answer. Your error handler does.
- It writes no log of its own. With [tenavu-logger](../logger/index.md), the event of the call has the error.
- The place where the state is kept cannot be changed.

## Between replicas

On CloudHub 2.0 the persistent Object Store is shared between the replicas of an application, so a circuit opened by one replica is open for the others. With two limits:

- **No lock between replicas.** Two replicas that write the same key at about the same time can overwrite each other: the last one wins.
- **The first write of a key.** If two replicas write a key for the very first time at the same moment, each can keep its own copy. In a test with 2 replicas, two first calls at the same time gave no error, but afterwards the circuit needed 8 failures to open instead of 5.

[How these were found](https://github.com/tenavu/tenavu-circuit-breaker#limits-of-shared-state), in the repository of the connector.

## The time it adds

Each call reads and writes the Object Store twice. On CloudHub 2.0, with 2 replicas of 0.1 vCore and no other load, that added 5.6 ms to the median call. [How it was measured](https://github.com/tenavu/tenavu-circuit-breaker-demo/blob/2d69847/evidence/BRU-58/latency-summary.md). It was measured with the same code before the connector joined tenavu, when it was named `mule4-circuit-breaker`.

## What was tested

- **Mule 4.9.1 Community Edition:** the connector's own tests, the example's test of a circuit that opens and closes, and [whole applications](../contribute/tests.md): an error outside the list, two keys that do not affect each other, a failed test call that opens the circuit again, and the scope with no global element.
- **On CloudHub 2.0, with 2 replicas:** a circuit opened by one replica blocked the calls of the other, and the time above.

## What was not tested

- The four tenavu connectors together, on CloudHub.
- Many replicas under load at the same time.
