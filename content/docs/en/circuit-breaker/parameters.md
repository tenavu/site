# Parameters

## The scope

`tenavu-circuit-breaker:execute`. Every parameter is an attribute of the scope.

| Parameter | Default | Meaning |
|---|---|---|
| `circuitBreakerKey` | required | The name of the circuit. Calls with the same key share it |
| `windowSize` | `20` | How many of the last outcomes it keeps |
| `minimumCalls` | `10` | How many outcomes it needs before it can open |
| `failureRateThreshold` | `50` | It opens when the percentage of failures, rounded down, is greater than this |
| `resetTimeout` | `30000` | Milliseconds open before a test call |
| `permittedCallsInHalfOpen` | `1` | Test calls allowed after `resetTimeout` |
| `successThreshold` | `1` | Test calls that must work to close it |
| `failureErrorTypes` | empty | The error types that count as failures, `NAMESPACE:IDENTIFIER`, separated by commas. A subtype of one of them counts too |

## The error

| Type | When |
|---|---|
| `TENAVU-CIRCUIT-BREAKER:OPEN` | The circuit is open, or all its test calls were already given. What is inside the scope did not run |

An error of what runs inside the scope reaches your flow as it was, whether it counts as a failure or not.

## The global element

`tenavu-circuit-breaker:config` has no fields, and the scope does not refer to it. You can leave it out.

## Where the state is kept

In the runtime's persistent Object Store, in a store named `tenavu-circuit-breaker-state`, one entry for each key. It cannot be changed. [What that means between replicas](limits.md#between-replicas).
