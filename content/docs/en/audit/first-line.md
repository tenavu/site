# Your first audit line

You will run a payments API, send a card that is declined, and read who asked for it. Here it runs on your machine. [Read it on CloudHub](cloudhub.md) does the same there.

## Run it

You need Git, and Anypoint Studio with Mule 4.9 or later and Java 17.

1. Clone the example: `git clone https://github.com/tenavu/tenavu-examples`
2. In Studio, use *File > Import > Anypoint Studio > Anypoint Studio project from File System*, and choose the folder.
3. Run the project. It is ready when the console says `DEPLOYED`.

## Send a payment that will be declined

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

## Read the line

Search the console for `"otel.event.name":"tenavu.audit"`. It is one line in the log, and it is open here so that you can read it. This one is from CloudHub, so the name of the application is the one it has there:

{{line}}

## Where it came from

This step wrote it, in the error handler of the call to the card processor:

{{denied}}

| In the line | Where it comes from |
|---|---|
| `tenavu.audit.client.id` | the header `client_id` of your call, kept at the start of the flow |
| `tenavu.audit.action`, `tenavu.audit.resource.type`, `tenavu.outcome` | what you wrote in the step |
| `tenavu.audit.resource.id` | the `orderId` of the payment |
| `tenavu.correlation_id` | Mule. The client has the same one in its answer |

## See the other outcome

Send another payment with a new `orderId` and without `simulate`. The card is approved, and now there are two audit lines: one for the authorisation, and one for the settlement, which runs later in another flow. Both have `my-client`.

## Next

- [Add it to your application](install.md)
- [Record the three outcomes](three-outcomes.md)
- [Say who did it](who-did-it.md)
