# The time they add

Once the application has handled many calls, the three connectors together add a few milliseconds. The first calls after a start pay more.

## What we measured

Three APIs that call each other, on CloudHub 2.0, with 0.1 vCore each and Mule 4.9.17. The times are the median of the whole call, through the three APIs:

| Call | Without the connectors | With the three |
|---|---|---|
| success, after many calls | 17 ms | 21 ms |
| failure, after many calls | 20 ms | 24 ms |
| first request after a start | 4.8 s | 6.4 s |
| third request after a start | 127 ms | 168 ms |
| first failure after a start | 155 ms | 544 ms |
| second failure after a start | 50 ms | 136 ms |

- The average call, and not the median one, took about 10 ms more.
- The first request is the largest cost: 1.6 s more each time the application starts. The connectors already load what they can while the application starts; before they did, it was 2.7 s more.
- The APIs without the connectors use Mule's Logger with fixed messages and Mule's default error handling, have no audit, and have fewer flows. The first and the third request come from a later run, with the same flows on both sides.
- The called system is simulated, so a real one adds its own time on both sides. Compare the differences, not the percentages.

## What was not measured

- Another size of vCore, or a private space.
- Many calls at the same time.
- One connector alone, on CloudHub.

[How it was measured, and the other numbers](https://github.com/tenavu/tenavu-logger/blob/main/docs/performance.md#across-three-applications), in the repository of tenavu-logger.
