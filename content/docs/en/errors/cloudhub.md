# Deploy to CloudHub 2.0

The connectors go inside your application's jar, so there is nothing to install on CloudHub and no connector to publish to your Exchange. What changes from your machine is where the properties come from and where you read the log.

## 1. Give each environment its properties

The example has one properties file for each environment, and `mule.env` chooses it:

{{env}}

This is the one for CloudHub. Copy it for each environment that you have:

{{env-dev}}

Without `tenavu.environment.name` the application does not deploy, so keep it in every one of these files.

## 2. Deploy it

The connectors need nothing of their own here. Deploy as you deploy any Mule application, with MuleSoft's guide:

- in Runtime Manager: [Deploying Apps to Shared Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space)
- with Maven: [Deploy Applications to CloudHub 2.0](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2)

For the example, these are the values:

| Setting | Value |
|---|---|
| File | `target/payments-app-1.0.0-SNAPSHOT-mule-application.jar`, from `mvn clean package` |
| Runtime | 4.9 or later |
| Java | 17 |
| Property | `mule.env` = `dev` |

A secret, such as `tenavu.policy.hash_key` of the logger, goes only in Runtime Manager, as a [protected property](https://docs.mulesoft.com/cloudhub-2/ch2-protect-app-props).

## 3. Call it

Use the URL that Runtime Manager shows for the application, in place of `http://localhost:8081`:

```bash
curl -i https://<your application>/api/payments \
  -H 'X-Correlation-ID: run-declined' \
  -H 'Content-Type: application/json' \
  -H 'client_id: my-client' \
  -d '{
    "orderId": "O-1", "amount": 25.5, "currency": "GBP",
    "simulate": "declined",
    "card": {"number": "4111111111111111", "expiry": "12/30",
             "cvv": "987", "holderName": "Jane Example"}
  }'
```

The answer is [the same 402](first-application.md#decline-a-card) as on your machine, except for the `origin`: it is now the name that you gave the application in CloudHub, such as `tenavu-payments-app`.

> **The example has no authentication.** Its CloudHub URL is public: send test data only, and delete the application when you finish.

## 4. Find the error in the log

Open the [application's logs in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs) and search for the `correlationId` of the answer. Each event is one line of JSON. You add no appender for that.

The events can also go to the log tool of your company: [Send the events somewhere else](../logger/send-the-events.md).

## Different from your machine

- A `POST` with no body and no `Content-Length` gets a 411 from CloudHub itself, before it reaches your application. That answer is not a problem of tenavu-errors.
- Follow a call by its `correlationId`. It is there with any plan. Traces are [another feature of MuleSoft](../logger/send-the-events.md#and-the-traces).
- The `origin` of a problem, and the `service.name` of an event, are the application's name in CloudHub.
- With 0.1 vCore, wait a little after you send `"simulate": "timeout"`. The simulated card processor takes 5 seconds to answer and holds the replica meanwhile, so the next call can also get a 504.
- In our test, each API called the next one by its public host, with `HTTPS` and port 443. In a private space an application also has an [internal endpoint](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths), which we did not test.

## What was tested there

On CloudHub 2.0, with Mule 4.9.17 and Java 17:

- **The example**, on 13 December 2026, deployed with Maven, with one replica of 0.1 vCore. The declined card, the timeout, the failure of the card processor and the amount over the limit gave the answers of [Your first handled failure](first-application.md#try-other-failures). The log had no card number.
- **The three applications** of [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers), on 10 December 2026. Their 12 scenarios gave the same answers as on Mule Community Edition.
