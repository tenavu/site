# A resposta e o evento

## O que o cliente recebe

`Content-Type: application/problem+json`, com estes campos:

| Campo | Sempre | O que é |
|---|---|---|
| `type` | sim | o tipo do problema: a base e o slug da linha |
| `title` | sim | um nome curto, sempre o mesmo |
| `status` | sim | o status HTTP |
| `detail` | quase | uma frase para o cliente. Uma resposta repassada de outra API pode não ter |
| `correlationId` | sim | o correlation ID do Mule. O mesmo está no log |
| `code` | não | o código da linha |
| `origin` | sim | a aplicação que achou o problema: no CloudHub, o nome que você deu a ela lá, como `tenavu-payments-app` |
| `errors` | não | [os campos que estão errados](your-own-errors.md#diga-qual-campo-esta-errado) |
| `causes` | não | as rotas que falharam em um `scatter-gather` ou `parallel-foreach`, no máximo 20 |
| `causes_omitted` | não | quantas rotas a mais falharam |

O formato deste corpo segue o [contrato](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md#3-error-body) da família.

O cabeçalho `Retry-After` vai para o cliente quando o outro sistema enviou um válido com um 429 ou um 503, e a sua resposta também é 429 ou 503.

### O que pode vir de dentro

O cliente nunca recebe a descrição que o Mule dá a um erro, o corpo original do sistema que você chamou, nem um stack trace. Três textos saem, porque você escolheu:

- a `description` do seu `raise-error`. Antes, os segredos em formatos conhecidos são mascarados;
- os itens de `tenavuErrorList`. Estes não são mascarados;
- a resposta de uma API [em que você confia](another-api.md).

Isso vale para as falhas que o handler recebe, em um listener que tem o bloco de erro.

## O que o log recebe

Uma linha de JSON para cada falha, no logger log4j2 `tenavu.logger.error`. É `ERROR` para um status de 500 ou mais, e `WARN` abaixo disso. Para levar só estas linhas a uma ferramenta sua, use esse nome na [sua configuração do Log4j](../logger/send-the-events.md#na-sua-ferramenta-de-log).

| Campo | Sempre | O que é |
|---|---|---|
| `timestamp` | sim | quando, em UTC |
| `severity_text`, `severity_number` | sim | `ERROR` e 17, ou `WARN` e 13 |
| `body` | sim | `Error handled` |
| `service.name` | sim | a aplicação, com o mesmo nome do `origin` |
| `service.version` | não | `tenavu.service.version` |
| `deployment.environment.name` | sim | `tenavu.environment.name` |
| `tenavu.api.layer` | não | `tenavu.api.layer` |
| `tenavu.contract.version` | sim | `1.0` |
| `tenavu.correlation_id` | sim | o ID que o cliente também tem |
| `tenavu.trace_point` | sim | `error` |
| `error.type` | quase | o tipo de erro do Mule |
| `tenavu.component.path` | não | o processor que falhou |
| `code.file.path`, `code.line.number` | não | o arquivo e a linha desse processor |
| `tenavu.problem.type` | sim | o `type` da resposta |
| `tenavu.problem.code` | não | o `code` da resposta |
| `http.response.status_code` | não | o status, quando o flow começou em um HTTP listener |
| `tenavu.masked_fields` | não | os campos que foram mascarados |

Ele nunca tem mensagem, corpo ou stack trace. Para isso, [use com o tenavu-logger](with-logger.md).

Para ter estes eventos também na ferramenta de log da sua empresa: [Levar os eventos a outra ferramenta](../logger/send-the-events.md).
