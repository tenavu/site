# O evento

Uma linha de JSON. Os nomes vêm do [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/), e o que ele não tem começa com `tenavu.`. Esta página tem os que você mais usa. [O contrato](../contribute/contract.md) explica todos os campos que os conectores escrevem, e há um [schema](https://github.com/tenavu/tenavu-contract/blob/main/schemas/log-event.schema.json).

## Em todo evento

| Campo | O que é |
|---|---|
| `timestamp`, `severity_text`, `body` | quando, a gravidade e a sua mensagem |
| `service.name`, `service.version`, `deployment.environment.name` | a aplicação, a versão e o ambiente dela |
| `tenavu.correlation_id` | o ID da chamada |
| `tenavu.business.key` | o [pedido ou registro](find-a-call.md#informe-a-chave-uma-vez), quando você informou um |
| `tenavu.flow.name` | o flow |
| `trace_id`, `span_id` | o trace, quando o Mule entrega um ao passo. Nos nossos testes, isso foi com o Mule 4.11 e a exportação do OpenTelemetry ligada. [O que é um trace](send-the-events.md#e-os-traces) |
| `tenavu.masked_fields` | o que foi escondido |

O `service.name` é o nome da aplicação: no CloudHub, o nome que você deu a ela lá. Um campo sem valor fica de fora.

## Pontos do flow

O `tenavu.trace_point` diz em que ponto do flow o evento foi escrito, e cada um acrescenta os seus campos:

| Ponto | Acrescenta |
|---|---|
| `server.start` | o método, a rota, o cliente e o tamanho da chamada: `http.request.method`, `http.route`, `tenavu.client.id`, `http.request.body.size` |
| `server.end` | o status, o tempo, o resultado e o resumo: `http.response.status_code`, `tenavu.duration_ms`, `tenavu.outcome`, `tenavu.outcome_category`, `tenavu.summary` |
| `consumer.start`, `consumer.end` | a mesma ideia, para uma mensagem ou um agendamento. O começo diz o que iniciou o flow, em `tenavu.trigger`. O fim não tem status |
| `client.start`, `client.end` | o sistema que você chamou, o tempo e como terminou: `server.service.name`, `tenavu.connector`, `tenavu.duration_ms`, `error.type`. [Mais de cada conector](outbound-calls.md#o-que-cada-conector-informa) |
| `producer.send` | uma mensagem que foi enviada |
| `error` | o tipo, a mensagem e o lugar no flow: `error.type`, `exception.message`, `code.file.path`, `code.line.number`, `tenavu.component.path` |
| `internal` | nada: é um passo seu |

## Campos que você preenche

Os que você mais usa. [Operações](operations.md#log) tem todos, com as regras.

| No passo | No evento |
|---|---|
| `message` | `body` |
| `eventName` | `otel.event.name`, um nome fixo para procurar |
| `processStage` | `tenavu.process.stage`, a etapa do negócio |
| `outcome` | `tenavu.outcome`, como `payment_declined`. Sem nenhum, [o fim decide](operations.md#como-um-fim-e-decidido) |
| `content` | `tenavu.content`, mascarado |
| `attributes` | campos seus, com pontos no nome |

O exemplo acrescenta o valor e a filial de um pagamento com `attributes`:

{{attributes}}

## O erro

{{event-error}}

O endereço na mensagem está escondido. Um erro de banco e um SOAP fault não têm mensagem aqui, porque ela pode repetir os seus dados. O mesmo vale para um `scatter-gather` com um deles dentro. A mensagem de um erro é cortada em 500 caracteres. `tenavu.upstream.body` é o que o outro sistema respondeu, também mascarado. Os campos `tenavu.problem.` são o que o cliente recebeu, quando quem responde é o [tenavu-errors](../errors/with-logger.md).

## O resumo

O fim de um flow diz por quais etapas ele passou, quais chamadas fez e onde falhou:

{{event-end}}

- **Ele precisa do começo.** O tempo e o resumo vêm do `server.start` ou do `consumer.start`. Escreva no flow que tem a origem, ou use [os eventos automáticos](automatic-events.md).
- **Ele precisa do evento `error`.** Quando o seu handler encerra o erro com `on-error-continue`, o resumo só tem a falha se o handler a registrou.
- **Ele lista no máximo** 20 etapas e 20 chamadas, e diz quantas deixou de fora. Uma chamada que ninguém registrou não aparece.

## Tamanho

Um evento tem no máximo 7168 bytes. Acima disso, estes campos saem, nesta ordem, até caber: o payload, o conteúdo, o stack trace, o corpo do outro sistema, as causas, o resumo. O evento então tem `tenavu.truncated`.
