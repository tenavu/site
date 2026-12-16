# Choose the numbers

The circuit keeps the outcome of the last calls with the same key. It opens when too many of them failed, stays open for a while, and then lets a test call through.

## How it decides

1. It keeps the last `windowSize` outcomes. Each one is a failure (an error of `failureErrorTypes`) or not.
2. Until there are `minimumCalls` outcomes, it does not open.
3. Then it opens when the percentage of failures, rounded down to a whole number, is greater than `failureRateThreshold`. With 50, 5 failures in 10 calls do not open it; 6 do.
4. It stays open for `resetTimeout` milliseconds.
5. Then it lets `permittedCallsInHalfOpen` test calls through. After `successThreshold` of them work, it closes. One that fails opens it again.

An error that is not in the list counts as a call that worked. It still reaches your flow.

## One set for each environment

In the example, the numbers are properties. On your machine they are small, so that you can see the circuit open:

{{local}}

In the environment on CloudHub they are the defaults of the connector:

{{dev}}

> **Keep them out of the file that every environment reads.** In the example, `config.yaml` is declared before `config-local.yaml`, and a key that was in both files took its value from `config.yaml`. The local numbers did not apply.

## Choices that do not work

- `minimumCalls` greater than `windowSize`: the window never has enough calls, and the circuit never opens.
- `successThreshold` greater than `permittedCallsInHalfOpen`: the test calls run out before the circuit can close, and then every call is blocked, until one test call fails and opens it again.

A circuit that already exists keeps the `windowSize` it was created with, until it closes after its test calls. A new value applies after that.

Every parameter, with its default: [Parameters](parameters.md).
