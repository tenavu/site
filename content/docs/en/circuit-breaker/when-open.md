# Answer when the circuit is open

While the circuit is open, the scope does not run what is inside it. Your flow gets the error `TENAVU-CIRCUIT-BREAKER:OPEN` at once, and handles it like any other error.

## With tenavu-errors

Give the error a row in `tenavu/errors.yaml`. This is the row of the example:

{{row}}

The client gets this answer, with the ID of the call:

{{answer}}

503 says that the service is not available now and can be tried again later. Recorded in the example's MUnit test, on Mule Community Edition 4.9.1.

Without the row, the client gets the default answer of tenavu-errors, a 500. [How a row works](../errors/your-own-errors.md).

## Without tenavu-errors

Catch the type `TENAVU-CIRCUIT-BREAKER:OPEN` in your error handler, and answer as you do for your other errors.

## In the log

With [tenavu-logger](../logger/index.md), the event of the call says why it failed. It has no HTTP status, because the call was not made:

{{event}}

## When it closes again

After `resetTimeout`, the next call goes through as a test. If it works, the circuit closes. If it fails with an error of the list, the circuit opens again at once, for another `resetTimeout`. [Choose the numbers](numbers.md) says how to change each one.

The example has a test that does all of this: five failed calls, then a call that gets the 503 without reaching the card processor, then one good call that closes the circuit. [See the test](https://github.com/tenavu/tenavu-examples/blob/main/src/test/munit/payments-test-suite.xml).
