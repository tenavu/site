# Read it on CloudHub 2.0

The connector goes inside your application's jar. There is nothing to install on CloudHub, and no appender to configure: the events are in the log that you already open.

## Deploy as you do today

Set the environment in the properties file that the application loads there, or [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). [Deploy to CloudHub 2.0](../errors/cloudhub.md) has every step for the example.

## Find one request

1. Open the logs of the application in Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs).
2. Search for the correlation id. With [tenavu-errors](../errors/index.md), every error answer has it, in `correlationId`. Mule also accepts the one that the client sends in `X-Correlation-ID`.

This is a declined payment there, shortened:

{{event-error}}

| To find | Search for |
|---|---|
| one request | its `tenavu.correlation_id` |
| everything about one order | its [business key](follow-a-record.md) |
| the failures | the message of your error event, such as `"Error handled"` in the example |
| one type of failure | the type, such as `"HTTP:TIMEOUT"` |

Keep the quotes: in [the search of Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax), a colon has a meaning of its own.

Each application has its own log. CloudHub keeps 100 MB or 30 days of it, the first that comes. To search many at once, use the [log search of Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs), which needs an Advanced or Titanium subscription, or [send the events to a tool of your own](send-the-events.md).

## Change the level of one kind of event

Each kind of event has its own logger. You change its level in Runtime Manager, as MuleSoft shows in [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories). These are the names to use there:

| Events | Logger |
|---|---|
| Requests that arrive, and their end | `tenavu.logger.server` |
| Calls to other systems over HTTP | `tenavu.logger.client.http` |
| Calls of another connector | `tenavu.logger.client.` and its name, such as `db` |
| Messages read from a queue, and flows started by a schedule or a file | `tenavu.logger.consumer` |
| Messages sent to a queue | `tenavu.logger.producer.` and the connector, such as `jms` |
| Steps of your own | `tenavu.logger.internal` |
| Errors | `tenavu.logger.error` |
| All of them | `tenavu.logger` |

The level of `tenavu.logger` is for all, and the one of a more exact name wins. You can also give some events [a logger of your own](operations.md#a-logger-of-your-own).

CloudHub restarts the application when you apply it. You do not need a new version of the application.

Change the level there, and not in your `log4j2.xml`: [MuleSoft says](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system) that a change in that file may not appear in the logs of Runtime Manager.

## Keep the events in the CloudHub log

If you have your own `log4j2.xml`, never put `additivity="false"` on `tenavu.logger`, or on a logger under it. In our test on CloudHub, an own console appender with that setting lost every event, with no error.

Is the log empty? Check that the application still forwards its logs to Anypoint Platform: [Disable or Enable Logging](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#disable-or-enable-logging). It does by default.

## Different from your machine

- `service.name` is the name of the application in CloudHub.
- You do not need traces to follow a request: use the correlation id. [What a trace is, and where it is](send-the-events.md#and-the-traces).

## What was tested there

- **Mule 4.9.17, 4.9.24 and 4.13.2**, all with Java 17: the example and its events, read from the log of the application.
- **The level of a logger** changed in Runtime Manager, with 4.9.24 and two replicas.
- **Not tested:** the searches of this page in the screen of Runtime Manager. We read the log through its API.
