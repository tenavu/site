# Find who did something

The lines are in the log of your application, the one that you already open.

## Search the log

Open the logs of the application in Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs). Then search:

| To find | Search for |
|---|---|
| every audit line | `"tenavu.audit"` |
| what happened to one record | `"tenavu.audit" AND "O-1"` |
| what one client did | `"tenavu.audit" AND "my-client"` |
| what was refused | `"tenavu.audit" AND "denied"` |
| the rest of the story of one line | its `tenavu.correlation_id` |

These searches follow [MuleSoft's search syntax](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax). [Limits](limits.md#what-was-tested) says how far we tried them.

Each application has its own log. With three APIs, search the one that did the action.

## How long it stays there

> CloudHub keeps 100 MB or 30 days of the log, the first that comes. If your company has to keep the audit for longer, [send the lines somewhere else](keep-the-lines.md) from the first day.

## Do not turn it off by mistake

The lines go to the logger `tenavu.audit`, at `INFO`. If you set that name to `WARN` or above in [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories), no line is written.

Is the log empty? [When something is missing](../connectors/index.md#the-events-are-gone) says what else to check.
