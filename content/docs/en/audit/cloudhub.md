# Read it on CloudHub 2.0

The connector goes inside your application's jar. There is nothing to install on CloudHub, and the lines are in the log that you already open.

## Deploy as you do today

Set the environment in the properties file that the application loads there, or [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). [Deploy to CloudHub 2.0](../errors/cloudhub.md) has every step for the example.

## Find who did it

Open the logs of the application in Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs). Then search:

| To find | Search for |
|---|---|
| every audit line | `"tenavu.audit"` |
| what happened to one record | `"tenavu.audit" AND "O-1"` |
| what one client did | `"tenavu.audit" AND "my-client"` |
| what was refused | `"tenavu.audit" AND "denied"` |
| the rest of the story of one line | its `tenavu.correlation_id` |

These searches follow [MuleSoft's search syntax](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax). We read the log through the API of Runtime Manager, and did not try them on its screen.

Each application has its own log. With three APIs, search the one that did the action.

## How long it stays there

> CloudHub keeps 100 MB or 30 days of the log, the first that comes. If your company has to keep the audit for longer, [send the lines somewhere else](keep-the-lines.md) from the first day.

## Do not turn it off by mistake

The lines go to the logger `tenavu.audit`, at `INFO`. If you set that name to `WARN` or above in [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories), no line is written.

## What was tested there

On CloudHub 2.0, with Mule 4.9.17 and Java 17, on 13 December 2026:

- the example, with a declined card;
- the three test APIs. The process and the system ones recorded audit lines, with the three outcomes: an order created, a cancellation that came too late, and a credential that was not accepted.
