# The error table

## The defaults

**Another system answered you.** The status of its answer decides.

| It answered | Your client gets | `type` ends in |
|---|---|---|
| 401, 403, 407 | 500, with the code `UPSTREAM_AUTH` | `internal` |
| 408 | 504 | `upstream-timeout` |
| 429 | 503, with its `Retry-After` when it is valid | `upstream-unavailable` |
| any other 4xx | the same status | the name of the status, such as `not-found` |
| 500, 501, 502 | 502 | `upstream-error` |
| 503 | 503, with its `Retry-After` when it is valid | `upstream-unavailable` |
| 504 | 504 | `upstream-timeout` |
| any other 5xx | 500, or your `ANY` row | `internal` |

**There was no answer, or the error is yours.** The type of the error decides.

| Error type | Your client gets | `type` ends in |
|---|---|---|
| `*:TIMEOUT` | 504 | `upstream-timeout` |
| `*:CONNECTIVITY` | 503 | `upstream-unavailable` |
| `*:RETRY_EXHAUSTED` | the answer of the error that was retried, or 503 | `upstream-unavailable` |
| `APIKIT:BAD_REQUEST`, `MULE:VALIDATION` | 400 | `invalid-request` |
| `MULE:SERVER_SECURITY` | 401 | `unauthorized` |
| `MULE:NOT_PERMITTED` | 403 | `forbidden` |
| `APIKIT:NOT_FOUND` | 404 | `not-found` |
| `APIKIT:METHOD_NOT_ALLOWED` | 405 | `method-not-allowed` |
| `APIKIT:NOT_ACCEPTABLE` | 406 | `not-acceptable` |
| `APIKIT:UNSUPPORTED_MEDIA_TYPE` | 415 | `unsupported-media-type` |
| `APIKIT:NOT_IMPLEMENTED` | 501 | `not-implemented` |
| `MULE:EXPRESSION`, `MULE:TRANSFORMATION` | 500 | `internal` |
| anything else | 500 | `internal` |

A type matches by its exact name, not by its parent. An error of the Validation module, such as `VALIDATION:BLANK_STRING`, is not `MULE:VALIDATION`, so it is a 500 until you give it a row.

## The order of the search

The first one that matches wins:

1. your row for the exact type, then your row for `*:` and the same identifier;
2. your row for the status that the other system answered;
3. the default table;
4. your `ANY` row;
5. a 500.

Your row for a type wins over any status. Your rows are the ones in your file, over the ones of your company's catalog.

## The file

`src/main/resources/tenavu/errors.yaml`

| Key | Required | What it holds |
|---|---|---|
| `tenavu_errors` | yes | `1`, the version of the format |
| `extends` | no | a list of catalog names. Each is `tenavu/errors/<name>.yaml` on the classpath |
| `rows` | no | the rows, by key |

### The key of a row

| Key | Matches |
|---|---|
| `PAYMENT:DECLINED` | that error type |
| `"*:TIMEOUT"` | that identifier in any namespace. Keep the quotes |
| `429` | that status, answered by another system. Never one of your own errors |
| `ANY` | what nothing else matched |

### The fields of a row

| Field | Required | Rule | When it is missing |
|---|---|---|---|
| `status` | yes | a number from 400 to 599, and not 408 | |
| `slug` | yes | lowercase words with `-` between them. It is the end of `type` | |
| `title` | no | text | the name of the status |
| `detail` | no | text | a general sentence |
| `code` | no | text. Your own code, for your clients | no `code` in the answer |

A row of the application replaces the whole row of the catalog, not field by field. Two rows can share a slug only with the same status and title. The `description` of your own `raise-error` wins over the row's `detail`.
