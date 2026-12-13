# tenavu-audit

A connector that records who did what in your Mule application: which client, which action, on which record, and how it ended. Each one is a line of JSON in the log of your application.

This is the line of a declined payment, recorded on CloudHub 2.0:

{{line}}

## When to use it

Use it for the actions that somebody may ask about months later: a payment, a cancelled order, a changed address. To follow what the flow does, use [tenavu-logger](../logger/index.md). The two work together, and each one works alone.

## What do you want to do?

| I want to | Read |
|---|---|
| see it work in an application | [Your first audit line](first-line.md) |
| use it in my application | [Add it to your application](install.md) |
| find who did something, on CloudHub | [Read it on CloudHub](cloudhub.md) |
| record the failures and the refusals too | [Record the three outcomes](three-outcomes.md) |
| be sure of who is in the line | [Say who did it](who-did-it.md) |
| keep the lines for longer | [Keep the lines](keep-the-lines.md) |
| look up a field of the step or a property | [Configuration](configuration.md) |
| know every field of the line | [The audit line](the-line.md) |
| know what it does not do | [Limits](limits.md) |

## What it needs

| | |
|---|---|
| Maven coordinates | `com.tenavu:tenavu-audit-connector`, classifier `mule-plugin` |
| Version | `1.0.0-SNAPSHOT`. 1.0.0 is not released yet |
| Mule runtime | 4.9.0 or later |
| Java | 17 |
| XML namespace | `http://tenavu.com/schema/mule/tenavu-audit`, prefix `tenavu-audit` |
| Licence | Apache-2.0 |
