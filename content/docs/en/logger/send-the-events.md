# Send the events somewhere else

Start with the CloudHub log. The events are there with nothing to configure, and for many teams it is enough. [Find a request there](cloudhub.md#find-one-request).

You need this page when:

- you have to search many applications at once
- you have to keep the events for more than CloudHub does: 100 MB or 30 days, the first that comes
- your company already has a log tool, and everything goes there

Every event is masked before it leaves the connector, so each of these ways gets the masked one.

## Choose the way

| You want | Use | Your plan | In your application |
|---|---|---|---|
| one search for all your applications, inside Anypoint | [Anypoint Monitoring](#in-anypoint-monitoring) | Advanced or Titanium | Nothing |
| the events in Splunk or another log tool | [A Log4j appender](#in-your-own-log-tool) | Any | A `log4j2.xml` and the library of the tool |
| the events in an OpenTelemetry collector | [Direct Telemetry Stream](#in-an-opentelemetry-collector) | Advanced or Titanium | Nothing, with Mule 4.11 or later |
| only some events, in a queue, a file or an API | [Your flow](#from-your-flow) | Any | One operation |

## In Anypoint Monitoring

The [log search of Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs) reads the logs of all your applications. So one correlation id can find the events of every application that the request passed through. [What MuleSoft's plans include](https://docs.mulesoft.com/monitoring/).

We have not tested the events there yet.

## In your own log tool

MuleSoft has a guide for this, with Splunk as the example: [Integrating with Your Logging System Using Log4j](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system). Follow it. The connector writes to the normal log of Mule, so the events go to the appender with everything else.

Know these four things first. The first three are MuleSoft's rules:

- **A Console appender is not enough.** The console is off by default in CloudHub 2.0, so a change that you make only there may not appear in Runtime Manager. Use an appender that sends the log to your tool.
- **The appender has to be asynchronous,** and one that writes to a file is removed by the platform.
- **MuleSoft Support does not help** with a logging configuration of your own.
- **Keep the event as plain JSON.** The pattern in MuleSoft's example puts the date and the level before the message. Use `%m%n` alone if your tool has to read the fields. The connector puts nothing in the thread context of Log4j, so the line has every field once.

Do not put `additivity="false"` on `tenavu.logger`. In our test, that took every event out of Runtime Manager.

## In an OpenTelemetry collector

> MuleSoft offers this only in the Advanced and Titanium plans, and from Mule 4.11. Its name is Direct Telemetry Stream. With it on, features such as the [Telemetry Exporter](https://docs.mulesoft.com/monitoring/telemetry-exporter) of Anypoint Monitoring are not available for that application. Decide it with the team that looks after your platform.

This is the simplest way when you already have it. Mule sends its own log to a collector that you run, and the events of the connector go with it: there is nothing to add to the application. The setup is MuleSoft's, in [Direct Telemetry Stream from Mule Runtime](https://docs.mulesoft.com/mule-runtime/latest/otel-support#direct-telemetry-stream-from-mule-runtime). These are its properties for the log, with the values of our test. You set them [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props):

{{otel}}

You see the events in the tool behind your collector. They stay in Runtime Manager too. Mule exports only `INFO` and above, unless you change `mule.openTelemetry.logging.exporter.level`: the lines of [a debug session](debug-one-request.md) are not there.

The collector receives each event as text. This part of its configuration turns the line into fields:

{{collector}}

Put your own exporter in place of `<yours>`. It needs the `contrib` distribution of the collector, which has the `transform` processor.

## From your flow

`log-json` writes the event and also puts its JSON in a variable. The example uses it when a payment is settled:

{{log-json}}

Then it adds the event to a file that another system reads:

{{log-use}}

A queue or an HTTP call works in the same way: the variable is the content. Put it in a `try`, as the example does, so that a problem with the copy does not fail the payment.

Always give it a `target`. Without one, the event takes the place of your payload.

## And the traces?

A trace is another thing. It is the drawing of one request, with the time of each step, and Mule makes it without any connector. On CloudHub 2.0 you turn it on in Runtime Manager, with [Enable Trace Data Collection](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space#enable-trace-data-collection), and you see it in Anypoint Monitoring, under [Traces](https://docs.mulesoft.com/monitoring/traces).

MuleSoft offers it in the Advanced and Titanium plans, on the US and EU clouds, and it keeps 10% of the requests of a Mule application. The events do not depend on it: every request has its correlation id, with any plan.

## What was tested

- **On CloudHub 2.0, with Mule 4.13.2, on 13 December 2026.** The OpenTelemetry export and an HTTP appender sent the events of a failed call to another application of ours. The events were in the CloudHub log too.
- **On a local Mule 4.11.0 Community Edition**, with the collector `contrib` 0.140.0: the configuration above turned the line into fields.
- **Not tested:** Splunk or another commercial tool, Anypoint Monitoring, the volume of a real application, and the traces.
