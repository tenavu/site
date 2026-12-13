# Your first events

You will run a payments API, send one payment, and read what it wrote. Here it runs on your machine. [Read it on CloudHub](cloudhub.md) does the same there.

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

## Read the first event

Search the console for `run-declined`. The first line is the arrival of the payment. This is the step that wrote it:

{{start}}

And this is the event, with its main fields. It is one line in the log, and it is open here so that you can read it. It is from CloudHub, where the application was named `tenavu-payments-app`:

{{event-start}}

You wrote the message, the key and the content. The connector added the rest. The card number has only its last four digits, and the `cvv` is gone.

## Read the story

With the same id there are more lines. These are the ones that matter, from the run on CloudHub:

{{story}}

The last one has a summary of the whole request, with the call that failed. [The event](the-event.md#the-summary) explains it.

## Next

- [Add it to your application](install.md)
- [Read it on CloudHub](cloudhub.md)
- [Send the events somewhere else](send-the-events.md)
