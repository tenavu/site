# Log without changing your flows

Two properties write the start and the end of each flow, and each call to another system. The example uses both:

{{trace}}

The last line of it gives a name to a system: `trace.peers.` and the name of the configuration that calls it.

## What you get

- **For each request or message:** its start, and its end with the status, the time and [the summary](the-event.md#the-summary).
- **For each call:** the two events of [the scope](outbound-calls.md), over HTTP, SOAP, databases, JMS, VM, Anypoint MQ, files and SFTP.

## It does not write twice

If your flow logs its own start, there is no automatic one. The same goes for the end, and for a call that is already inside `log-request`. So write by hand only what you want to add, such as a start with a business key, and leave the rest.

## Leave something out

These two are not in the example:

```yaml
tenavu:
  # Flows with no automatic start and end, such as a health check. Their calls are still written.
  trace.flows.exclude: "health-flow,ping-flow"
  # Only these connectors.
  trace.calls.connectors: "http,db"
```

## Check that it is on

When the application starts, the log has a line that begins with `tenavu-logger: automatic events are on`. If it is not there, nothing automatic is written.

## What they do not have

- No `trace_id`. Only the events that you write have it.
- No payload and no headers, except in [a debug session](debug-one-request.md).
- No event name, step of the business or fields of your own.
- A flow that another flow calls with `flow-ref` writes nothing of its own.
