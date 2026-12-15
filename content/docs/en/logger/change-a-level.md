# Change the level of one kind of event

Each kind of event has its own logger. You change its level in Runtime Manager, as MuleSoft shows in [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories). CloudHub restarts the application when you apply it. You do not need a new version of the application.

## The names to use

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

## Not in your log4j2.xml

Change the level in Runtime Manager, and not in your `log4j2.xml`: [MuleSoft says](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system) that a change in that file may not appear in the logs of Runtime Manager.

If you have your own `log4j2.xml`, never put `additivity="false"` on `tenavu.logger`, or on a logger under it. [The events are gone](../connectors/index.md#the-events-are-gone) says why.

To see the debug lines of one request, there is a logger of its own: [See more of one request](debug-one-request.md).
