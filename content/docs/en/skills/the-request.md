# Write a good request

The skills work with a one-line request. But whatever the request does not say, the agent has to guess or ask.

## The template

{{template}}

The template is in English, but any language works. Delete a line that does not apply.

## What to write on each line

| Line | Why it helps |
|---|---|
| Requirements | It is where the numbers R1, R2... come from. A file is better than a text in the conversation: it stays in the project |
| Contract | The agent extends the spec that exists, instead of creating another one |
| Our rules | Names and standards [of your company](your-rules.md) |
| Who calls it | It is what shows whether the same call can arrive twice |
| What it calls | The agent cannot see the other system. Say what it takes, and if it accepts a repeated call |
| Out of scope | Avoids code that another team already has, such as the login at the gateway |
| Done when | Gives the agent a command to check its own work |

You do not need to name a pattern. Say what happens, such as "the app sends again when it loses the connection", and the skill chooses.

## The request of our session

On 13 December 2026 we asked Claude Code for a new endpoint in an example project: the cancellation of an order. This is the request, as it was sent.

{{request}}

## What it delivered

The [report of the session](https://github.com/tenavu/site/blob/main/recordings/skills-report.md) is in our repository, as the agent wrote it.

- 15 requirements: 12 from the document and 3 from the company's rules.
- 18 tests, 14 of them new. All passed, and passed again when we ran them later.
- The Idempotent Receiver, applied. Retry and Circuit Breaker, considered and not applied, with the reason.
- 7 decisions for us. The first one: two of our rules did not fit together.

The orders system is simulated in the tests. It was a single session, of about 9 minutes, with Claude Opus 5.5, and another one can end differently.

## Smaller requests

These work too:

- "Review this flow."
- "This API hangs when the credit service gets slow."
- "Write the MUnit tests of this endpoint."
