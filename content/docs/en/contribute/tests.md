# Test with whole applications

[tenavu-tests](https://github.com/tenavu/tenavu-tests) has Mule applications that use the connectors, one at a time and together. It shows what the tests of one connector cannot show, such as an application that must not start with a wrong property.

It is for people who change a connector. To learn how to use one, see [the example application](../../../example/).

## Run it with your change

You need Java 17, Maven 3.9 and Git. Put the two projects side by side:

```bash
git clone https://github.com/tenavu/tenavu-errors.git
```

```bash
git clone https://github.com/tenavu/tenavu-tests.git
```

If you are going to send the change, clone your fork of the connector instead.

Make your change in `tenavu-errors`. Then, inside `tenavu-tests`:

```bash
TENAVU_ERRORS=../tenavu-errors sh scripts/run.sh
```

- For the other connectors, use `TENAVU_LOGGER`, `TENAVU_AUDIT` and `TENAVU_CIRCUIT_BREAKER`. You can give more than one.
- You do not need to commit your change first.
- The connectors that you do not name come from Maven Central, at the versions of its `pom.xml`.
- Every application is built with the version of your folder, whatever it is.

The first time takes longer: it downloads a lot.

## Read the result

The first lines say where each connector came from. Check that yours came from your folder:

```text
tenavu-errors 1.0.1-SNAPSHOT installed from the folder ../tenavu-errors
```

Then there is one line for each group of tests, with `passed` or `failed` and the file of its log.

## What it tests

| Connector | Tests |
|---|---|
| tenavu-logger | The automatic events, a data policy from a company's jar, the debug session, the summary and the global element. Wrong properties that stop the application |
| tenavu-errors | The default table, and a company's table in a jar. A wrong table, or no environment, that stops the application |
| tenavu-audit | A step with no outcome, no configuration, no environment or an unknown layer. Each one stops the application |
| tenavu-circuit-breaker | An error that does not count, two independent circuits, a failed test call that opens it again, and the scope with no global element |
| tenavu-errors and tenavu-logger | One event for each failure, and what happens with the wrong handler |

## Three applications that call each other

The folder [`layers`](https://github.com/tenavu/tenavu-tests/tree/main/layers) has three APIs and a queue. They show one ID and one error as they pass from one application to the next. They run in Docker, and can go to CloudHub 2.0 with a script.

The folder [`bench`](https://github.com/tenavu/tenavu-tests/tree/main/bench) measures the time that the connectors add.

> These two use the connectors that are already published. They do not test your change.

## When to run it

Nothing runs it for you, and it does not block a pull request. Run it before you send a change that affects how an application starts, or two connectors together, and say in the pull request what you ran.

It runs on Mule Community Edition. It does not show how your change behaves on CloudHub.
