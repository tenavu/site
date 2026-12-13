# See more of one request

Sometimes you need the headers or the payload, and you cannot turn on `DEBUG` for everybody. A debug session does it for one client, one order or one request, and it ends by itself.

## Turn it on

Add these properties to the application, in Runtime Manager. They are not in the example. MuleSoft shows how: [Changing App Behavior with Properties](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props).

```properties
tenavu.debug.business_keys=O-1042
tenavu.debug.until=2026-12-14T18:30:00Z
```

The log also has to let these lines pass. In Runtime Manager, set the category `tenavu.logger.debug` to `DEBUG`. MuleSoft shows how: [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories). CloudHub restarts the application. On your machine, the example has it in its `log4j2.xml`.

Each event of that order that has more to show now gets a second one, with `tenavu.debug_session` and more detail. It has the headers that you allow, the query string and the stack trace of an error. With `tenavu.payload.enabled=true`, it has the payload too. All of it is masked.

## Choose what to follow

| Property | Follows |
|---|---|
| `tenavu.debug.business_keys` | a [business key](follow-a-record.md) |
| `tenavu.debug.client_ids` | a client, by its header `client_id` |
| `tenavu.debug.correlation_ids` | one request |

Put commas between the values: at most 10, counting the three properties together.

- The client is read at the `server.start`. A flow with no start, automatic or yours, cannot follow a client.
- A business key follows the start that took it and the events after it, not the ones before.

> **Who calls you can choose these values.** A caller that knows the id, the key or the client that you follow also turns on the detail for its own requests. Keep the time short.

## It ends by itself

- `tenavu.debug.until` is required, and it can be at most 24 hours ahead. Write `Z` for UTC, or the offset, such as `+01:00`.
- Each value writes at most 1,000 extra lines in each replica.
- After the end, the application works as before, even if the properties are still there.
