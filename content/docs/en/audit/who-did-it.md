# Say who did it

The "who" is the client application that called your API. It can also be a person, when you know who it is.

## Where the client comes from

When you fill nothing, the connector reads the header `client_id` of the request. When there is no such header, the line says `anonymous`.

> **The header is only what the caller said.** The connector does not check it. The one that does is the Client ID Enforcement policy, in API Manager: [see it at MuleSoft](https://docs.mulesoft.com/gateway/latest/policies-included-client-id-enforcement).

With the policy on, a call with a wrong id never reaches your flow. So it has no audit line here.

## Keep it at the start

Keep the client in a variable, right after the listener:

{{keep}}

Then pass it in each step, with `clientId="#[vars.clientId]"`. After a call to another system, the attributes of the message are the ones of that answer. Without the variable, the line could say `anonymous`, or the name of somebody else.

There is another way: give the call a `target`. Then its answer goes to a variable, and the attributes are still the ones of the request.

## When the action ends in another flow

A message on a queue does not bring the header with it. The example sends the client in the properties of the message:

{{queue-send}}

And reads it on the other side:

{{queue-read}}

Now the settlement, which runs after the client got its answer, still says who asked for the payment.

## When there is no client

A flow that starts with a scheduler has no caller. Give it a name of your own, such as `clientId="nightly-batch"`, so that the line does not say `anonymous`. This is not in the example.

## The person

Use `userId` for the end user. It is personal data, so it is written as `[REDACTED]` until you allow it:

```xml
<tenavu-audit:config name="Tenavu_Audit_Config" releaseUserId="true"/>
```

Decide this with whoever looks after personal data in your company. The example takes the value from a property, so each environment can be different:

{{config}}

{{released}}

In a real API, take the user from a token that was already checked, and not from a header. An e-mail passes when it is allowed. A password, a token or a card number never does.
