# Read a Salesforce composite response

The payments API of the example does not call Salesforce. This code is based on `orders-sys-api`, in [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers).

Salesforce answers a `/composite` request with 200 even when some of its parts failed. Mule raises no error, so no error handler runs. Read the response after the call:

```xml
<tenavu-errors:read-composite config-ref="Tenavu_Errors_Config" target="composite"/>
<choice>
  <when expression="#[vars.composite.outcome == 'partial']">
    <raise-error type="PAYMENT:PARTLY_SAVED" description="Some parts of the payment were not saved."/>
  </when>
</choice>
```

`Tenavu_Errors_Config` is [your configuration of the connector](existing-application.md#1-add-the-connector). Your `<mule>` element needs the namespace:

```xml
xmlns:tenavu-errors="http://tenavu.com/schema/mule/tenavu-errors"
xsi:schemaLocation="http://tenavu.com/schema/mule/tenavu-errors
  http://tenavu.com/schema/mule/tenavu-errors/current/mule-tenavu-errors.xsd"
```

The operation raises nothing for a part that failed, and it writes no log. What to do is your decision. `partial` means that at least one part failed, and it is also the value when all of them did.

The fields of the result are in [Operations](operations.md#read-composite).

## Say it in the log

When you do not raise an error, the flow ends well and the log says `success`. With [the automatic events](../logger/automatic-events.md) of tenavu-logger, put these two inside the `when`, in place of the `raise-error`, and the end says `partial`:

```xml
<set-variable variableName="tenavuOutcome" value="partial"/>
<set-variable variableName="tenavuFailedStatuses" value="#[vars.composite.failedStatuses]"/>
```

If you write the `server.end` yourself, give it `outcome="partial"`.

## Good to know

- The response is the payload by default. When it is inside another object, pass that part: `response="#[payload.payload]"`.
- A part has no Mule error type. Only the rows of your table keyed by a status, or `ANY`, apply to it.
- Salesforce's `message` is not in the result. It stays in your payload.
- Only `/composite` is read, not `graph`, `batch`, `sobjects` or `tree`.
- The whole response is read into memory.
- This was tested with made-up responses, not with a Salesforce organisation.
