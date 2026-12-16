# Add it to your application

Put the call inside one scope, and say which errors mean that the other system is failing.

## 1. Add the dependency

{{dep}}

The `<mule>` element needs the namespace too. If you write the XML by hand, add it, and add the pair to the `xsi:schemaLocation` that is already there:

```text
xmlns:tenavu-circuit-breaker="http://tenavu.com/schema/mule/tenavu-circuit-breaker"

http://tenavu.com/schema/mule/tenavu-circuit-breaker http://tenavu.com/schema/mule/tenavu-circuit-breaker/current/mule-tenavu-circuit-breaker.xsd
```

## 2. Put the call inside the scope

This is the call to the card processor in the example:

{{execute}}

| Field | What to put |
|---|---|
| `circuitBreakerKey` | A name for the system you call. Calls with the same key share one circuit |
| `failureErrorTypes` | The error types that mean the system is failing, separated by commas |

The other fields have defaults. The example puts them in properties, so that each environment has its own: [Choose the numbers](numbers.md).

> **Do not leave `failureErrorTypes` empty.** With no error type in it, no call counts as a failure, and the circuit never opens.

Only the errors in the list count. In the example, a declined card is an error too (`PAYMENT:DECLINED`), but it is not in the list: the card processor answered, so it is not failing.

The scope needs no global element. The example has one, `tenavu-circuit-breaker:config`, with no fields; an application without it works the same.

## 3. Deploy

The connector asks for nothing else. Deploy the application as you do today, with MuleSoft's guide, [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) or [with Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2), on Mule 4.9.1 or later.

The state of each circuit is in the runtime's persistent Object Store. On CloudHub 2.0 the replicas of an application share it only with Object Store v2 or in Runtime Cluster Mode. [What that means](limits.md#between-replicas).

## Next

When the circuit is open, your flow gets the error `TENAVU-CIRCUIT-BREAKER:OPEN`. [Give the client an answer for it](when-open.md).
