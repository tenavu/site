# Add it to your application

Most of the work is to remove things: the handlers that set a status, and the error logs that repeat each other.

## 1. Add the connector

Add the dependency to the `pom.xml`:

{{dep}}

Until 1.0.0 is released, add this inside `<repositories>` too:

{{repo}}

The `<mule>` element needs the namespace too. If you write the XML by hand, add it, and add the pair to the `xsi:schemaLocation` that is already there:

```text
xmlns:tenavu-errors="http://tenavu.com/schema/mule/tenavu-errors"

http://tenavu.com/schema/mule/tenavu-errors http://tenavu.com/schema/mule/tenavu-errors/current/mule-tenavu-errors.xsd
```

Set `tenavu.environment.name` in a properties file that the application loads with `<configuration-properties>`. Then configure the connector, with your other global elements:

{{config}}

Without `tenavu.environment.name` the application does not deploy, so set it in every environment. On CloudHub, set it in the properties file of that environment or [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). The connector asks for nothing else: deploy the application as you do today, with MuleSoft's guide, [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) or [with Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## 2. Use the connector in your error handler

`tenavu-errors:handle` finds the answer to the error. The three variables carry it to the listener:

{{handler}}

An application can have only one `<configuration>`. If yours has one, add the attribute to it. With tenavu-logger in the application, [the handler has one more step](with-logger.md).

## 3. Replace the error response of each listener

Remove the old `<http:error-response>` and put this one in its place:

{{listener}}

> **Do not skip this one.** The application deploys without it, but Mule then sends its own error text. In our test the client got a 500 with the address of an internal system in its text.

## 4. Go through the handlers you have

A flow with its own `<error-handler>` does not use the default one. For each handler, choose one:

| Your handler | What to do |
|---|---|
| only sets a status and a body | Delete it. If the status is not the default one, add a row to [your table](your-own-errors.md) |
| only writes a log | Delete it. The connector already writes one event for each failure |
| does real work for one type of error | Keep it, and end that flow's handler with the global one |
| ends with a generic `ANY` handler | Replace that last one with the global one |

To use the global handler at the end of a flow's own, give its `on-error-propagate` a name, outside the `<error-handler>`:

```xml
<on-error-propagate name="answer-any-error" logException="false">
  <!-- the same steps as above -->
</on-error-propagate>

<error-handler name="global-error-handler">
  <on-error ref="answer-any-error"/>
</error-handler>
```

Then the flow handles what is its own, and leaves the rest:

```xml
<error-handler>
  <on-error-continue type="PAYMENT:OVER_LIMIT">
    <set-payload value="#[output application/json --- {status: 'REVIEW'}]"/>
  </on-error-continue>
  <on-error ref="answer-any-error"/>
</error-handler>
```

If one of your own handlers is an `on-error-propagate`, the listener still reads the three variables. Set them there, or the client gets the fixed 500 of the listener block.

## 5. APIkit

Remove the handlers that APIkit generated in the main flow, or end them with `<on-error ref="answer-any-error"/>`. Put the listener block above in its listener. The router's errors, such as `APIKIT:BAD_REQUEST` and `APIKIT:NOT_FOUND`, are already in [the default table](error-table.md).

## 6. Tell your clients

The body of your errors changes, and some statuses change too. The usual ones are a 500 that becomes a 502, 503 or 504 when another system failed.
