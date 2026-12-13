# Record the three outcomes

An audit that has only what worked does not answer "who tried?". Record the action in the three places where it can end.

## Choose the outcome

| Outcome | When | In the example |
|---|---|---|
| `success` | The action was done | The card was authorised |
| `denied` | Somebody said no: there was no permission, or the request was refused | The card was declined |
| `failure` | It was not done, for another reason | The card processor did not answer |

The connector does not guess the outcome. You write it, and any other word writes no line.

**`denied` or `failure`?** Use `denied` when somebody refused the request, and `failure` when it could not be done. In our test APIs, the cancellation of an order that was already shipped is a `failure`: the client was allowed to ask, but it was too late. Choose one rule with your team, and use it in every API.

## Put one step in each place

A `try` around the action gives you the three. This is the authorisation of a card in the example, without the call inside it:

{{outcomes}}

- The first step runs only when the call worked.
- `PAYMENT:DECLINED` is an error type of this application. [How to create one](../errors/your-own-errors.md).
- `ANY` is the last one, for everything else.
- `on-error-propagate` sends the error on, so your error handler still answers the client.

## It never breaks your flow

When a line cannot be written, the flow goes on, and the log has a warning that says why:

```text
tenavu-audit: no audit event written at <the step>: outcome is not success, failure or denied
```

This happens when the outcome is another word, when `action` or `resourceType` is empty, or when one of them has data that has to be hidden, such as an e-mail. The value is never in the warning.

Search the log for `no audit event written` from time to time. If it is there, a line is missing.

## Test it

The suite of the example checks the audit of each payment: the action, the record, the outcome and the client. [See the tests](https://github.com/tenavu/tenavu-examples/blob/main/src/test/munit/payments-test-suite.xml).
