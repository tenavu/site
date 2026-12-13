# tenavu-logger

A connector that writes what your Mule application does as one line of JSON for each event. It fills the fields that Mule already knows, hides secrets and personal data, and writes to the log of your application.

On CloudHub that is the log you open in Runtime Manager. [The same line can go to other tools](send-the-events.md) too.

## What you use

| In your flow | What it does |
|---|---|
| `tenavu-logger:log` | Writes one event |
| `tenavu-logger:log-request` | A scope around a call to another system: one event before it and one after it |
| `tenavu-logger:log-json` | Writes one event, and also gives its JSON to your flow |

## Where to start

- New to it: [Your first events](first-events.md), with an application that is ready to run.
- You have an application already: [Add it to your application](install.md).
- You do not want to touch your flows: [Log without changing your flows](automatic-events.md).

## Where the code comes from

Most of the code in these pages is from [tenavu-examples](https://github.com/tenavu/tenavu-examples), a payments API with the three connectors. [See what it has, and what its tests check](../../example/). The path of the file is above each piece. When a page shows code that is not in the example, it says so.

> Version 1.0.0 is not released yet. What you can try today is the `1.0.0-SNAPSHOT`, and it can change.
