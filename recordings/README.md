# Recordings

What really ran, for the pages that quote it. No file has an organisation id or the host of an application.

| File | What it is | Where and when |
|---|---|---|
| `audit-declined.json` | the audit line of a declined card, id `run-declined` | tenavu-examples on CloudHub 2.0, Mule 4.9.17, 2026-12-13 |
| `errors-declined.json` | the error event of the same call | the same run |
| `errors-answers.json` | the answers to the failures of the example | the same run, one replica of 0.1 vCore |
| `errors-unauthorized.json` | the error event of a call that got a 401 from the system below | `orders-sys-api`, of tenavu-tests, changed for a test of the log, on CloudHub 2.0, Mule 4.13.2, 2026-12-13 |

Also seen, with no file of its own:

- In the run of the example, the log of the application had 230 lines and no card number. A `POST` with no body and no `Content-Length` got a 411.
- Without the `<http:error-response>` of the connector in its listener, an application with tenavu-errors answered 500, as plain text, with Mule's own message: `HTTP GET on resource 'http://<an internal host>/payments/3' failed: internal server error (500).` Mule Community Edition 4.9.0 in Docker, 2026-12-12.
- The three answers of "Pass up another API's error", with the id `run-trust`, came from the three APIs of tenavu-tests on Mule Community Edition 4.9.0 in Docker, 2026-12-13. They pass the problem up as they are; for the answer without the property, a second copy of `orders-exp-api` ran with another address in `tenavu.errors.trusted_type_bases`.
