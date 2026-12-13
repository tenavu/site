# When something is missing

Some mistakes give you no error: the application starts, and something is not there. Find what you see, and check the cause.

## The client gets the wrong answer

| What you see | Probable cause |
|---|---|
| Mule's error text, sometimes with an internal address | The listener does not have [the new error response](../errors/existing-application.md#3-replace-the-error-response-of-each-listener) |
| Always the same 500 | A handler of yours is an `on-error-propagate` and [does not set the three variables](../errors/existing-application.md#4-go-through-the-handlers-you-have) |
| The default answer, and not yours | `tenavu/errors.yaml` has [another name or is in another folder](../errors/your-own-errors.md) |
| A 500 `Internal error` for an error of yours | [Its type has no row](../errors/your-own-errors.md#give-an-error-a-status-and-a-code) in `tenavu/errors.yaml` |
| One flow answers in another way | That flow has its own `<error-handler>`, so [it does not use the global one](../errors/existing-application.md#4-go-through-the-handlers-you-have) |

## The log does not have what you expect

| What you see | Probable cause |
|---|---|
| No event on CloudHub | Your `log4j2.xml` has [`additivity="false"` on `tenavu.logger`](../logger/cloudhub.md#keep-the-events-in-the-cloudhub-log) |
| No event at all, and a warning of `com.tenavu.logger` | A field of the logger's global element [is wrong, or is different from its property](../logger/configuration.md#the-global-element) |
| No start and no end of the flows | The automatic events are off. [How to check](../logger/automatic-events.md#check-that-it-is-on) |
| No event for the error | `loggerWritesEvent` is `true`, and [the handler does not log the error](../errors/with-logger.md#2-log-the-error-in-your-handler) or the application does not have tenavu-logger |
| `[REDACTED]` in the place of the content | It is XML or CSV, [it has more than 1 MiB](../logger/limits.md#sizes), or a rule hides it |
| No order number | It looks like a card number or an e-mail, or [another rule of the key](../logger/follow-a-record.md#what-can-be-a-key) left it out |
| The next application does not have the order number | [The header is not in the call](../logger/follow-a-record.md#send-it-to-the-next-application), or that application [does not accept it](../logger/follow-a-record.md#who-can-send-you-a-key) |
| No audit line | Search for [`no audit event written`](../audit/three-outcomes.md#it-never-breaks-your-flow): the warning says why. With no warning, check that the logger `tenavu.audit` [is at `INFO`](../audit/cloudhub.md#do-not-turn-it-off-by-mistake) |

## The application does not start

Here there is an error. These are the usual causes:

- [`tenavu.environment.name`](../logger/install.md#3-say-which-environment-it-is) is not set in that environment.
- In `tenavu/errors.yaml`, a key that starts with `*` [has no quotes](../errors/your-own-errors.md#change-a-default-answer).
- A file that yours names, [for the errors](../errors/your-own-errors.md#share-the-rows-of-your-company) or [for the data](../logger/protect-your-data.md#one-policy-for-the-whole-company), is not there.
- An audit step [has no `outcome`](../audit/configuration.md#mistakes-that-stop-the-deployment).
