# A tabela de erros

## Os padrões

**Outro sistema respondeu.** Quem decide é o status da resposta dele.

| Ele respondeu | O seu cliente recebe | O `type` termina em |
|---|---|---|
| 401, 403, 407 | 500, com o código `UPSTREAM_AUTH` | `internal` |
| 408 | 504 | `upstream-timeout` |
| 429 | 503, com o `Retry-After` dele quando é válido | `upstream-unavailable` |
| qualquer outro 4xx | o mesmo status | o nome do status, como `not-found` |
| 500, 501, 502 | 502 | `upstream-error` |
| 503 | 503, com o `Retry-After` dele quando é válido | `upstream-unavailable` |
| 504 | 504 | `upstream-timeout` |
| qualquer outro 5xx | 500, ou a sua linha `ANY` | `internal` |

**Não houve resposta, ou o erro é seu.** Quem decide é o tipo do erro.

| Tipo do erro | O seu cliente recebe | O `type` termina em |
|---|---|---|
| `*:TIMEOUT` | 504 | `upstream-timeout` |
| `*:CONNECTIVITY` | 503 | `upstream-unavailable` |
| `*:RETRY_EXHAUSTED` | a resposta do erro que foi repetido, ou 503 | `upstream-unavailable` |
| `APIKIT:BAD_REQUEST`, `MULE:VALIDATION` | 400 | `invalid-request` |
| `MULE:SERVER_SECURITY` | 401 | `unauthorized` |
| `MULE:NOT_PERMITTED` | 403 | `forbidden` |
| `APIKIT:NOT_FOUND` | 404 | `not-found` |
| `APIKIT:METHOD_NOT_ALLOWED` | 405 | `method-not-allowed` |
| `APIKIT:NOT_ACCEPTABLE` | 406 | `not-acceptable` |
| `APIKIT:UNSUPPORTED_MEDIA_TYPE` | 415 | `unsupported-media-type` |
| `APIKIT:NOT_IMPLEMENTED` | 501 | `not-implemented` |
| `MULE:EXPRESSION`, `MULE:TRANSFORMATION` | 500 | `internal` |
| qualquer outro | 500 | `internal` |

Um tipo vale pelo nome exato, não pelo tipo pai. Um erro do módulo Validation, como `VALIDATION:BLANK_STRING`, não é `MULE:VALIDATION`, então ele é um 500 até você criar uma linha.

## A ordem da busca

Vence a primeira que combina:

1. a sua linha para o tipo exato, depois a sua linha para `*:` e o mesmo identificador;
2. a sua linha para o status que o outro sistema respondeu;
3. a tabela padrão;
4. a sua linha `ANY`;
5. um 500.

A sua linha para um tipo vence qualquer status. As suas linhas são as do seu arquivo, que vencem as do catálogo da sua empresa.

## O arquivo

`src/main/resources/tenavu/errors.yaml`

| Chave | Obrigatória | O que guarda |
|---|---|---|
| `tenavu_errors` | sim | `1`, a versão do formato |
| `extends` | não | uma lista de nomes de catálogo. Cada um é `tenavu/errors/<nome>.yaml` no classpath |
| `rows` | não | as linhas, por chave |

### A chave de uma linha

| Chave | Combina com |
|---|---|
| `PAYMENT:DECLINED` | esse tipo de erro |
| `"*:TIMEOUT"` | esse identificador em qualquer namespace. Mantenha as aspas |
| `429` | esse status, respondido por outro sistema. Nunca um erro seu |
| `ANY` | o que nenhuma outra pegou |

### Os campos de uma linha

| Campo | Obrigatório | Regra | Quando falta |
|---|---|---|---|
| `status` | sim | um número de 400 a 599, menos 408 | |
| `slug` | sim | palavras em minúsculas, com `-` entre elas. É o fim do `type` | |
| `title` | não | texto | o nome do status |
| `detail` | não | texto | uma frase geral |
| `code` | não | texto. Um código seu, para os seus clientes | a resposta não tem `code` |

Uma linha da aplicação troca a linha inteira do catálogo, e não campo por campo. Duas linhas só podem ter o mesmo slug com o mesmo status e o mesmo título. A `description` do seu `raise-error` vence o `detail` da linha.
