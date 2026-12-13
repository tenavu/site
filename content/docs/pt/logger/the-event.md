# O evento

Uma linha de JSON. Os nomes vêm do [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/), e o que ele não tem começa com `tenavu.`. O schema está no [contrato](https://github.com/tenavu/tenavu-contract/blob/main/schemas/log-event.schema.json).

## Em todo evento

| Campo | O que é |
|---|---|
| `timestamp`, `severity_text`, `body` | quando, a gravidade e a sua mensagem |
| `service.name`, `service.version`, `deployment.environment.name` | a aplicação, a versão e o ambiente dela |
| `tenavu.correlation_id` | o ID da chamada |
| `tenavu.business.key` | o [pedido ou registro](follow-a-record.md), quando você informou um |
| `tenavu.flow.name` | o flow |
| `trace_id`, `span_id` | o trace, quando o Mule coloca um no log dele. [O que é um trace](send-the-events.md#e-os-traces) |
| `tenavu.masked_fields` | o que foi escondido |

Um campo sem valor fica de fora.

## Pontos do flow

O `tenavu.trace_point` diz em que ponto do flow o evento foi escrito, e cada um acrescenta os seus campos:

| Ponto | Acrescenta |
|---|---|
| `server.start` | o método, a rota, o cliente e o tamanho da chamada |
| `server.end` | o status, o tempo, o resultado e o resumo |
| `consumer.start`, `consumer.end` | a mesma ideia, para uma mensagem ou um agendamento |
| `client.start`, `client.end` | o sistema que você chamou, o tempo e como terminou |
| `producer.send` | uma mensagem que foi enviada |
| `error` | o tipo, a mensagem e o lugar no flow |
| `internal` | nada: é um passo seu |

## Campos que você preenche

| No passo | No evento |
|---|---|
| `message` | `body` |
| `eventName` | `otel.event.name`, um nome fixo para procurar |
| `processStage` | `tenavu.process.stage`, a etapa do negócio |
| `outcome` | `tenavu.outcome`, como `payment_declined` |
| `content` | `tenavu.content`, mascarado |
| `attributes` | campos seus, com pontos no nome |

O exemplo acrescenta o valor e a filial de um pagamento com `attributes`:

{{attributes}}

## O erro

{{event-error}}

O endereço na mensagem está escondido. Um erro de banco e um SOAP fault não têm mensagem aqui, porque ela pode repetir os seus dados. `tenavu.upstream.body` é o que o outro sistema respondeu, também mascarado. Os campos `tenavu.problem.` são o que o cliente recebeu, quando quem responde é o [tenavu-errors](../errors/with-logger.md).

## O resumo

O fim de um flow diz por quais etapas ele passou, quais chamadas fez e onde falhou:

{{event-end}}

## Tamanho

Um evento tem no máximo 7168 bytes. Acima disso, estes campos saem, nesta ordem, até caber: o payload, o conteúdo, o stack trace, o corpo do outro sistema, as causas, o resumo. O evento então tem `tenavu.truncated`.
