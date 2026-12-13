# tenavu-errors documentation

A global error handler for Mule 4. When a flow fails, it picks an HTTP status, prepares an [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) problem for the client and writes one event to the log.

New here? Start with [your first handled failure](first-application.md). You run the example, and follow a declined card.

| | |
|---|---|
| Maven coordinates | `com.tenavu:tenavu-errors-connector`, classifier `mule-plugin` |
| Version | `1.0.0-SNAPSHOT`. 1.0.0 is not released yet |
| Mule runtime | 4.9.0 or later |
| Runs on | [CloudHub 2.0](cloudhub.md), Anypoint Studio, and Mule Community Edition |
| Java | 17 |
| XML namespace | `http://tenavu.com/schema/mule/tenavu-errors`, prefix `tenavu-errors` |
| Licence | Apache-2.0 |

## What do you want to do?

| I want to | Read |
|---|---|
| see it work in an application | [Your first handled failure](first-application.md) |
| deploy it to CloudHub | [Deploy to CloudHub 2.0](cloudhub.md) |
| add it to an API that already has error handlers | [Add it to an existing application](existing-application.md) |
| give my own errors a status and a code | [Define your own errors](your-own-errors.md) |
| show my client the error of another API of ours | [Pass up another API's error](another-api.md) |
| have the message and the causes in the log | [Use it with tenavu-logger](with-logger.md) |
| import the handler instead of writing it | [Import the ready handler](shipped-handler.md) |
| know which parts of a Salesforce composite failed | [Read a Salesforce composite response](salesforce-composite.md) |
| test my error answers | [Test your error handling](test-it.md) |
| look up a property, a file or a name | [Configuration](configuration.md) |
| know which status a failure gets | [The error table](error-table.md) |
| know the inputs and outputs of each operation | [Operations](operations.md) |
| know every field of the answer and of the event | [The answer and the event](answer-and-event.md) |
