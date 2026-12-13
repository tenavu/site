# Log a call to another system

Put the call inside `tenavu-logger:log-request`. You get one event before it and one after it, with how long it took and how it ended.

{{log-call}}

`peer` is the name of the system you call, as you want to read it in the log. This is the event after the call, when the card was declined:

{{event-call}}

## What it does with a failure

- The second event is an `ERROR`, with the type of the error.
- The error goes on to your error handler, as if the scope was not there.
- The text of the error is not in this event. It is in the `error` event that your handler writes.

## What each connector gives

| Connector | What you get |
|---|---|
| HTTP | the status: `http.response.status_code` |
| Database | the operation, the rows that changed, and the SQL state of a failure: `db.operation.name`, `tenavu.db.affected_rows`, `db.response.status_code` |
| Web Service Consumer | the status, and the code of the SOAP fault: `http.response.status_code`, `rpc.status_code` |
| JMS, when it reads | the queue, the id of the message, and how many times it was delivered: `messaging.destination.name`, `messaging.message.id`, `tenavu.messaging.delivery_count` |
| File and SFTP, when they read | the size: `file.size` |

A statement, its values, and the name of a file are never written. A call that publishes a message writes one event, not two.

## Good to know

- Keep only the call inside the scope. The time is of everything that is in it.
- If you need a `target`, put it on the scope, as above. On the call inside it, the event would have no status.
- Inside `until-successful`, each attempt writes its own two events.

[Operations](operations.md#log-request) has every field of the scope.

You can also get these two events [with no scope at all](automatic-events.md).
