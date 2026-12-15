# Achar uma chamada ou um pedido

Um correlation ID acha uma chamada. Uma chave de negócio acha tudo sobre um pedido: a chamada que o criou, a mensagem que o liquidou no dia seguinte e as duas falhas no meio do caminho.

## Ache uma chamada

1. Abra os logs da aplicação no Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs).
2. Procure o correlation ID. Com o [tenavu-errors](../errors/index.md), toda resposta de erro tem o ID, em `correlationId`. O Mule também aceita o que o cliente envia em `X-Correlation-ID`.

Este é um pagamento recusado lá, encurtado:

{{event-error}}

| Para achar | Procure |
|---|---|
| uma chamada | o `tenavu.correlation_id` dela |
| tudo sobre um pedido | a [chave de negócio](#informe-a-chave-uma-vez) dele |
| as falhas | a mensagem do seu evento de erro, como `"Error handled"` no exemplo |
| um tipo de falha | o tipo, como `"HTTP:TIMEOUT"` |

Mantenha as aspas: na [busca do Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax), os dois-pontos têm um significado próprio.

Cada aplicação tem o seu log. O CloudHub guarda 100 MB ou 30 dias, o que vier primeiro. Para buscar em várias ao mesmo tempo, use a [busca de logs do Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs), que precisa do plano Advanced ou do Titanium, ou [leve os eventos a uma ferramenta sua](send-the-events.md).

Você não precisa de traces para seguir uma chamada: use o correlation ID. [O que é um trace, e onde ele fica](send-the-events.md#e-os-traces).

O log está vazio? [Quando falta alguma coisa](../connectors/index.md#os-eventos-sumiram) diz o que conferir.

## Informe a chave uma vez

No começo do flow que recebe a chamada:

{{start}}

Dali em diante, todo evento dessa execução tem a chave, em `tenavu.business.key`: nos flows que ela chama, no error handler e em cada chamada.

Informe no flow que tem a origem. Com APIkit, informe no flow do endpoint e ligue os [eventos automáticos](automatic-events.md), como o exemplo faz: sem eles, o flow principal e o fim dele não têm a chave. Só um passo `server.start` ou `consumer.start` aceita uma.

## O que pode ser uma chave

- O número de um registro, nunca um dado pessoal. Se ela parece um número de cartão ou um e-mail, não é escrita.
- Um texto ou um número inteiro, com no máximo 128 caracteres. Uma chave maior fica de fora, e não é cortada.
- Um número longo é mais seguro com uma letra antes, como `O-1042`.

## Envie para a próxima aplicação

A chave não viaja sozinha. Adicione um cabeçalho à chamada:

{{headers}}

Esta linha está na chamada do [exemplo](outbound-calls.md). O cabeçalho é `x-tenavu-business-key`. Para enviar também os seus cabeçalhos, junte com `++`. Se a outra aplicação tem o conector, ela pega a chave quando registra o começo da chamada: com um passo `server.start`, ou com os [eventos automáticos](automatic-events.md). Dali em diante, os eventos dela têm a mesma chave.

Para uma mensagem em JMS, use `TenavuLogger::businessProperties(…)` nas propriedades da mensagem. Ele envia `tenavu_business_key`. A outra aplicação pega a chave no `consumer.start`, ou com os eventos automáticos. Uma fila VM não leva a chave: informe de novo no `consumer.start`.

Uma chave com vírgula ou acento, ou que parece um número de cartão ou um e-mail, não é enviada: a função entrega um objeto vazio. A função não conhece [a sua política](protect-your-data.md), então nunca use como chave um valor que só a sua política esconde.

## Quem pode enviar uma chave

Uma aplicação aceita a chave que vem na chamada, a não ser que a camada dela seja `experience`: quem chama essa camada está fora da sua empresa. Mude com `tenavu.business_key.adopt`. Uma `businessKey` que você informa sempre vence. Um cabeçalho que vem duas vezes não é aceito.

## Procure a chave

Procure a chave no log de cada aplicação. Para ver todas em uma busca só, [leve os eventos a um lugar só](send-the-events.md).
