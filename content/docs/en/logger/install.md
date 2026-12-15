# Add it to your application

Three places to change, and then one step wherever something matters to you.

## 1. Add the dependency

{{dep}}

Until 1.0.0 is released, add this inside `<repositories>` too:

{{repo}}

The `<mule>` element needs the namespace too. If you write the XML by hand, add it, and add the pair to the `xsi:schemaLocation` that is already there:

```text
xmlns:tenavu-logger="http://tenavu.com/schema/mule/tenavu-logger"

http://tenavu.com/schema/mule/tenavu-logger http://tenavu.com/schema/mule/tenavu-logger/current/mule-tenavu-logger.xsd
```

## 2. Configure the connector

Once, with your other global elements:

{{config-small}}

An application can have only one of these. The example fills more of its fields, all from properties:

{{config}}

## 3. Say which environment it is

In the properties file of each environment:

{{env-local}}

Each event says its environment, so you can tell `dev` from `prod` in a tool that receives both.

> **Do not forget this one.** Without it the application does not deploy.

On CloudHub, set it in the properties file of that environment or [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). The connector asks for nothing else: deploy the application as you do today, with MuleSoft's guide, [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) or [with Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## 4. Write your first event

At the start of the flow that receives the request. With APIkit, as in the example, it is the flow of the endpoint. Then turn on the [automatic events](automatic-events.md) too: without them, the main flow does not have the time, the summary or the key of this start.

{{start}}

| Field | What to put |
|---|---|
| `tracePoint` | `server.start` for a request that arrives. [The others](the-event.md#trace-points) |
| `message` | What happened, in your words. The only field you must fill |
| `businessKey` | The number of the order, payment or customer record. [What it is for](find-a-call.md#give-the-key-once) |
| `content` | What you want to see of the data. It is masked before it is written |

Leave the fields of the *Advanced* tab alone: they read the message by themselves.

## 5. Write the errors

With [tenavu-errors](../errors/with-logger.md) in the application, the same error handler answers the client and logs the error. Without it, add one step to your own handler. This piece is not in the example:

```xml
<on-error-propagate>
  <tenavu-logger:log tracePoint="error" level="ERROR" message="Order failed"/>
</on-error-propagate>
```

The type of the error, its message and the line of the flow are filled for you. For a database error or a SOAP fault the message stays out, because it can repeat your data.

## What about the loggers I have?

They keep working, and they write to the same log. Replace them when you change the flow. A normal `logger` is not masked, so start with the ones that write a payload.
