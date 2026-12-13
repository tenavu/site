# Your first handled failure

You will run [tenavu-examples](https://github.com/tenavu/tenavu-examples), a payments API, and follow a card that is declined. You need Mule 4.9 or later and Java 17.

## Run it

```bash
git clone https://github.com/tenavu/tenavu-examples.git
```

**In Anypoint Studio:** *File > Import > Anypoint Studio > Anypoint Studio project from File System*, choose the `tenavu-examples` folder, then *Run As > Mule Application*.

**In Anypoint Code Builder:** *File > Open Folder*, choose `tenavu-examples`, then *Run and Debug*.

**On CloudHub:** follow [Deploy to CloudHub 2.0](cloudhub.md), and use the URL of your application in the calls below.

The card processor is simulated inside the application, so there is nothing else to install.

## Decline a card

```bash
curl -i http://localhost:8081/api/payments \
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

```http
HTTP/1.1 402 Payment Required
Content-Type: application/problem+json; charset=UTF-8

{
  "type": "urn:tenavu:problem:payment-declined",
  "title": "Payment declined",
  "status": 402,
  "detail": "The card processor declined the payment.",
  "correlationId": "run-declined",
  "code": "PAY-402",
  "origin": "payments-app"
}
```

## Find where the answer came from

**1. The flow gives the refusal a name.** The card processor answered 403. The `error-mapping` turns it into an error of this application:

{{mapping}}

**2. The error handler calls the connector.** `tenavu-errors:handle` takes the error and gives back the status, the body and the headers:

{{handler-logger}}

**3. Your table has the answer.** The status, the title, the detail and the code are in the row of `PAYMENT:DECLINED`:

{{your-table}}

**4. The listener sends it.** This block reads the three variables that the handler left:

{{listener}}

## See the log

Look for `run-declined` in the console of Studio, or in the application's logs in Runtime Manager. Among the lines of the payment there is one error event. Here it has line breaks, and some fields are left out:

```json
{
  "severity_text": "WARN",
  "body": "Error handled",
  "service.name": "payments-app",
  "tenavu.correlation_id": "run-declined",
  "tenavu.business.key": "O-1",
  "tenavu.trace_point": "error",
  "error.type": "PAYMENT:DECLINED",
  "exception.message": "HTTP POST on resource 'http://[REDACTED]:8082/processor/authorise' failed: forbidden (403).",
  "tenavu.problem.type": "urn:tenavu:problem:payment-declined",
  "tenavu.problem.code": "PAY-402",
  "http.response.status_code": 402,
  "tenavu.upstream.body": "{\"status\":\"DECLINED\"}"
}
```

The client has the `correlationId`, and you search the log for it.

## Try other failures

Change `simulate`, and use a new `orderId` each time:

| Send | You get | Where the answer comes from |
|---|---|---|
| `"simulate": "timeout"` | 504 `ACME-504` | the company's table |
| `"simulate": "error"` | 502 | the connector's own table |
| `"amount": 5000`, without `simulate` | 422 `PAY-422` | `errors.yaml` |
| a body without `orderId` | 400 | the connector's own table: an APIkit error |

## The files

These are the files of the example that take part in an error.

{{sample}}

## Without Studio or an Anypoint account

The example also runs on Mule Community Edition, in Docker. You need Maven 3.9:

```bash
mvn clean package
docker compose -f .docker/compose.yaml up --build
```

## Next

Ready to see it there? [Deploy it to CloudHub](cloudhub.md). Already have an API? [Add it there](existing-application.md). To change what a failure answers, [define your own errors](your-own-errors.md).
