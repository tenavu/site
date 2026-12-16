# Recordings

What really ran, for the pages that quote it. No file has an organisation id or the host of an application.

| File | What it is | Where and when |
|---|---|---|
| `declined.json` | the events of a declined card, id `run-declined`, in the order of the log | tenavu-examples on CloudHub 2.0, Mule 4.9.17, 2026-12-13 |
| `errors-answers.json` | the answers to the failures of the example | the same run, one replica of 0.1 vCore |
| `errors-unauthorized.json` | the error event of a call that got a 401 from the system below | `orders-sys-api`, of tenavu-tests, changed for a test of the log, on CloudHub 2.0, Mule 4.13.2, 2026-12-13 |
| `logger-otel.properties` | the export of the log that MuleSoft's Direct Telemetry Stream made, with the address replaced | the same application. Another application received 2 posts of the export and 6 lines from an HTTP appender for one failed call, all with its id |
| `logger-collector.yaml` | the configuration of the collector, without the parts that were only for the test | `opentelemetry-collector-contrib` 0.140.0 and the three APIs of tenavu-tests on Mule Community Edition 4.11.0, in Docker, 2026-12-13: the fields of the event arrived as attributes |
| `breaker-open.json` | the answer to a payment while the circuit around the card processor was open, and its two events that carry `TENAVU-CIRCUIT-BREAKER:OPEN` | the MUnit test `circuit-opens-and-closes` of tenavu-examples, run alone on Mule Community Edition 4.9.1 (Java 17), with a logger added for the answer, on 2026-12-16. Five failed calls had opened the circuit |
| `orders.json` | four calls to three APIs that call each other, with the same answers simulated below: in `plain` without the connectors, with Mule's Logger and fixed messages; in `tenavu` with the three connectors. Each call ran once on each side, so the times do not compare speed. The hosts are cut | the APIs of tenavu-tests, `layers/`, on CloudHub 2.0, Mule 4.9.17, Java 17, 2026-12-13 |
| `skills-request.md`, `skills-profile.yaml` | the request and the company's rules of a session with the six plugins of tenavu-skills | Claude Code with Claude Opus 5.5, 2026-12-13, about 9 minutes. The project was an example of the skills, with a simulated backend |
| `skills-report.md` | what the agent answered at the end of that session, word for word | the same session. Its build was run again later, with the same result: 4 tests and 14 tests, none failed |
| `skills-session/` | the requirements that the session got, the contract, the flows and the tests that it wrote, as it left them, and the results in the output of its last build (`build.txt`) | the same session |
| `skills-first-report.md`, `skills-first-contract.yaml` | what the agent answered, word for word, and the contract that it wrote, when the request was one line and the project had no profile | another session, with the same plugins, model, project and requirements, 2026-12-13 |

Also seen, with no file of its own:

- In the run of the example, the log of the application had 230 lines and no card number. A `POST` with no body and no `Content-Length` got a 411.
- Without the `<http:error-response>` of the connector in its listener, an application with tenavu-errors answered 500, as plain text, with Mule's own message: `HTTP GET on resource 'http://<an internal host>/payments/3' failed: internal server error (500).` Mule Community Edition 4.9.0 in Docker, 2026-12-12.
- The three answers of "Pass up another API's error", with the id `run-trust`, came from the three APIs of tenavu-tests on Mule Community Edition 4.9.0 in Docker, 2026-12-13. They pass the problem up as they are; for the answer without the property, a second copy of `orders-exp-api` ran with another address in `tenavu.errors.trusted_type_bases`.
- The business key went from one application to the next: in four requests to the three APIs of tenavu-tests on CloudHub 2.0, Mule 4.9.17, 2026-12-13, every event of `orders-exp-api`, `orders-prc-api` and `orders-sys-api` had the key of the order.
