# Keep the lines

The connector writes to the log, and the log is not an archive. CloudHub keeps 100 MB or 30 days of it, the first that comes.

## First, ask your company

How long the audit has to stay, who can read it and where it goes is a decision of your company, not of the connector. Ask before you choose the tool.

## Then choose the way

The audit lines go out in the same ways as the events of the logger: [Send the events somewhere else](../logger/send-the-events.md) has each one, with the plan it needs and MuleSoft's guide.

To take only the audit, use the name of its logger, `tenavu.audit`. In the [Log4j guide of MuleSoft](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system), this is the part that chooses what goes to your appender:

```xml
<AsyncLogger name="tenavu.audit" level="INFO">
  <AppenderRef ref="YourAppender"/>
</AsyncLogger>
```

The lines also go on to the normal log, with everything else.

Do not put `additivity="false"` on it. In our test on CloudHub, with the logger of tenavu-logger, that took every event out of Runtime Manager.

## What the connector cannot promise

It hands the line to the log of Mule and goes on. It does not know if the line arrived: a full queue in Log4j, or a tool that is down, can lose it with no error in your flow.

If your company cannot lose any line, write the record in a database too, in the same flow.

## What was tested

On 13 December 2026, on CloudHub 2.0 with Mule 4.13.2, the lines of one call went to another application of ours, and the audit line was with them. No commercial log tool was tested.
