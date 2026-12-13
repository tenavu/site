# Operações

Duas operações e um scope, com cada campo e a regra dele. [Colocar na sua aplicação](install.md) mostra como começar.

## log

Escreve um evento. A sua mensagem não muda. Este passo não está no exemplo:

```xml
<tenavu-logger:log tracePoint="internal" message="Stock checked"/>
```

| Campo | Padrão | O que saber |
|---|---|---|
| `message` | obrigatório | O `body` do evento |
| `level` | `INFO` | `TRACE`, `DEBUG`, `INFO`, `WARN` ou `ERROR`. Outro valor é escrito como `INFO` |
| `tracePoint` | nenhum | [Em que ponto do flow](the-event.md#pontos-do-flow). `client.start`, `client.end` e `producer.send` são do scope, então ficam de fora aqui |
| `eventName` | nenhum | Palavras minúsculas com pontos, como `order.received` |
| `processStage` | nenhum | `Card Authorisation` vira `card_authorisation`. Use letras sem acento |
| `outcome` | [calculado no fim](#como-um-fim-e-decidido) | O que aconteceu, como `payment_declined`. Letras minúsculas, dígitos e `_`: ele não é convertido, e outro valor fica de fora |
| `outcomeCategory` | [calculado no fim](#como-um-fim-e-decidido) | `business` ou `technical`. Só em um fim que não deu certo |
| `loggerCategory` | o do ponto do flow | [Um logger só seu](#um-logger-so-seu) |
| `businessKey` | a recebida | Só em `server.start` e `consumer.start`. [As regras de uma chave](follow-a-record.md#o-que-pode-ser-uma-chave) |
| `content` | nenhum | Uma expressão: escreva `#['note']`, e não `note`. [O que pode ser lido](#o-que-pode-ser-lido) |
| `attributes` | nenhum | Campos seus, com pontos no nome. Um nome que já é do evento, ou que começa com `tenavu.` ou `otel.`, fica de fora. Um valor é um texto, um número, verdadeiro ou falso, ou uma lista deles |
| `problem` | nenhum | Só em `error`: [a resposta que o cliente recebeu](#um-erro-com-a-resposta-dele) |

Um valor que quebra uma destas regras fica de fora, com um aviso no logger `com.tenavu.logger`, e o seu flow continua. Duas coisas falham, sim: uma expressão sua com erro, e um `content` que não é uma expressão.

**A aba Advanced.** Estes leem a mensagem sozinhos. Não mexa neles, a não ser que o valor esteja em outro lugar:

| Campo | Padrão | Para que serve |
|---|---|---|
| `messageAttributes` | `#[attributes]` | A chamada ou a mensagem que chegou, e a chave recebida |
| `payload` | `#[payload]` | O tamanho e o tipo dele. O valor só em um começo ou um fim em `DEBUG`, com `tenavu.payload.enabled=true` |
| `error` | `#[error]` | O erro, em `error` e em um fim |
| `status` | `#[vars.httpStatus]` | O status HTTP, de 100 a 599 |
| `failedStatuses` | `#[vars.tenavuFailedStatuses]` | O que as partes que falharam em um `partial` responderam |

Com `#[null]`, o passo não lê aquela parte, e os campos dela não aparecem no evento.

## log-json

Os mesmos campos, e ele também entrega o JSON, em qualquer nível. Informe um `target`, ou o JSON toma o lugar do seu payload. [Um exemplo](send-the-events.md#a-partir-do-seu-flow).

Quando a configuração não pode ser usada, ele entrega `null`.

## log-request

Um scope em volta de uma chamada. Ele tem `level`, `message`, `eventName`, `processStage`, `loggerCategory`, `attributes`, `payload`, `messageAttributes`, `target` e `targetValue`, e um campo só dele:

| Campo | Padrão | O que é |
|---|---|---|
| `peer` | nenhum | O nome do sistema que você chama |

- O `level` é o de uma chamada que deu certo. Uma falha é sempre `ERROR`.
- Sem `message`, os eventos dizem `Request started` e depois `Request finished` ou `Request failed`. Uma mensagem que você publica diz `Message sent` ou `Message not sent`.
- Uma variável que você define dentro do scope se perde quando o scope tem um `target`.
- Coloque uma chamada em cada scope. Com duas dentro, o evento depois delas não tem status nem outro resultado.
- Uma conexão que falha mantém o tipo dela, como `JMS:CONNECTIVITY`. Assim, o seu handler para esse tipo continua funcionando.
- Quando a chamada monta o próprio corpo, o tamanho dela não é escrito. Informe o mesmo corpo em `payload` para ter o tamanho.

[Como usar](outbound-calls.md).

## Como um fim é decidido

Isto vale para `server.end` e `consumer.end`, quando você não preenche os campos.

**O status**, só em `server.end`, é a variável `httpStatus`: defina no seu flow, ou informe `status`. Em um [fim automático](automatic-events.md) de um flow que falhou, `tenavuErrorStatus` vem primeiro. Quem deixa essa variável é o [tenavu-errors](../errors/configuration.md#variaveis).

**O resultado** vem desse status: 404 é `not_found`, qualquer outro a partir de 400 é `failure`, e o resto é `success`. Sem status, é `failure` quando há um erro, e `success` quando não há. Por isso, quando o seu handler encerra o erro com `on-error-continue`, defina também `httpStatus`, ou o fim diz `success`. Um `consumer.end` não tem status: nele, escreva você mesmo o fim, com `outcome="failure"`.

**A categoria** diz de quem foi a falha. A primeira linha que servir decide:

| O fim | Categoria |
|---|---|
| `partial`, e uma parte falhou com 500 ou mais, ou com 401, 403, 407, 408 ou 429 | `technical` |
| qualquer outro resultado que não seja `failure`, como `payment_declined` | `business` |
| em `server.end`, um status de 400 a 499, menos 401, 403, 407, 408 e 429 | `business` |
| qualquer outra coisa | `technical` |

**Quando só algumas partes deram certo,** um fim automático não tem como saber. Defina a variável `tenavuOutcome` como `partial`, e `tenavuFailedStatuses` com a lista dos status que falharam. [Com um composite do Salesforce](../errors/salesforce-composite.md#diga-isso-no-log).

## Um erro com a resposta dele

Informe a resposta em `problem`, e o evento diz o que o cliente recebeu. [O handler do exemplo](../errors/with-logger.md) faz isso.

- O status dentro da resposta escolhe o nível: `ERROR` a partir de 500, `WARN` abaixo. O seu `level` não conta.
- `status` é o que o seu listener enviou. Informe `#[null]` em um flow que não responde a ninguém, como um que lê uma fila.
- `tenavu.upstream.body` é o que o outro sistema respondeu, com no máximo 2000 caracteres. Um `scatter-gather` que falhou não tem esse campo.
- Escreva uma vez para cada falha.

## O que pode ser lido

| Tipo do dado | No evento |
|---|---|
| JSON | Cada campo, mascarado pelo nome e pelo valor |
| Java, como um mapa ou uma lista | O mesmo. Uma data ou um stream dentro dele vira `[REDACTED]` |
| `text/plain` | Um texto só, mascarado pelo valor |
| Qualquer outra coisa, como XML ou CSV | `[REDACTED]` |

## Um logger só seu

Cada tipo de evento tem [o seu logger](cloudhub.md#mude-o-nivel-de-um-tipo-de-evento). Com `loggerCategory="orders.payment"`, o evento vai para `tenavu.logger.orders.payment`, e você pode mudar o nível só desses.

- Use `a-z`, `0-9`, `_` e `-`, com pontos entre as palavras, até 64 caracteres.
- Ele aceita um texto ou uma `${property}`. Com uma expressão, a aplicação não sobe.
- `debug` já é usado pela [sessão de debug](debug-one-request.md).
