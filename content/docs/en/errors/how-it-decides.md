# How a failure is decided

## Whose fault is it?

Each default answers one question for the client: what can I do about it?

- **A timeout is a 504, never a 408.** A 408 says the client was slow to send its request. Here the client did nothing wrong: a system behind you did not answer.
- **A 500 from below is a 502.** A 500 from you says that the bug is in your application. A 502 says that it is in a system that you call.
- **A 401 from below is a 500.** It is your application's credential that was refused. If the client got a 401, it could try to renew its own token, and that would not help. The code `UPSTREAM_AUTH` tells you what it was.
- **A 429 from below is a 503.** Your application called too much, not the client.
- **A 404 from below stays a 404.** When one API calls another, what is missing is almost always what the client asked for. If that is not true for your call, give it a row.

## Retries

When `until-successful` gives up, Mule raises `RETRY_EXHAUSTED`, which says nothing about the cause. The connector looks at the error that was retried: a timeout is still a 504, and a 404 is still a 404. A row of yours for `RETRY_EXHAUSTED` wins.

## Several failures at the same time

In a `scatter-gather` or a `parallel-foreach`, more than one route can fail. Each route is decided alone. When all of them give the same status, the client gets that status. When they differ, the `ANY` row decides, which is a 500 by default. The answer lists the routes in `causes`.

## One event for each failure

A failure can go through several handlers on its way up. The connector remembers it and writes the event only the first time. Each attempt of a retry is a failure of its own, so two retries of a private flow that always fails give three events. The memory holds the last 10,000 failures.

## If the connector itself fails

The client gets a 500 with no text about what went wrong, and the log gets one warning with only the class of the exception.
