# The tenavu skills

Six plugins for Claude Code that change how it works in a Mule 4 project. It starts from the requirements, writes the contract before the code, and tests every endpoint.

There is no command to learn. You describe the work, and the skills come in when the request matches them.

## What each plugin does

| Plugin | What it does |
|---|---|
| `api-first` | Numbers the requirements before the code, calls the other plugins, and checks every requirement at the end |
| `api-contracts` | Makes each endpoint start from the contract, in OpenAPI or RAML |
| `integration-patterns` | Finds where a repeated message does harm, and applies the Idempotent Receiver |
| `resilience-patterns` | Finds where a slow system brings the application down: Circuit Breaker, retry, a session that expires, and many calls in parallel |
| `engineering-profile` | Applies [the rules of your project and of your company](your-rules.md) |
| `mule-engineering` | Writes flows, DataWeave, the APIkit router, MUnit tests and connectors |

The two pattern plugins also say when a pattern is **not** needed.

## What you get

1. What was already in the project and was reused.
2. The list of requirements, numbered (R1, R2...).
3. The contract, the code and the tests.
4. Each pattern considered, applied or not, with the reason.
5. The decisions that are yours.
6. A table with every requirement: done and tested, done with no test, or not done.

## Where to start

- You do not have the plugins yet: [Install](install.md).
- You are about to ask for your first change: [Write a good request](the-request.md).
- Your company has its own standards: [Use your own rules](your-rules.md).
