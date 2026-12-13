# Test your error handling

Test what the client gets: call the endpoint over HTTP and check the status and the body. A test that calls the flow directly skips the listener, and the listener is where a missing block shows.

This test of [the example](first-application.md) declines a card, and checks the status, the code and the id:

{{test}}

It calls the application through this sub-flow:

{{test-call}}

## Four things that make it work

- **Take any status.** Without the `response-validator`, the test's own request fails on a 402 before you can check it.
- **Use a free port.** The `dynamicPorts` of the `munit-maven-plugin` replace `http.port` for the run, so the test does not depend on 8081 being free. It is in [the example's pom.xml](first-application.md#the-files).
- **Set the environment.** The application under test also needs `tenavu.environment.name`.
- **Enable the flows.** List the main flow, the flow of the operation and the simulated system in `munit:enable-flow-sources`.

## A mocked 404 is not a 404

`HTTP:TIMEOUT` is an error with no response, so a mock of it is true to life. `HTTP:NOT_FOUND` is different. In a real call the connector reads the status from the response, and a mocked error has no response. The answer in the test is then a 500.

To test a status that another system answers, call a small HTTP flow that answers it, in place of a mock. The example does this with its simulated card processor. [See all its tests](../../../example/#tests).
