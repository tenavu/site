# Seguir um pedido

Um correlation ID acha uma chamada. Uma chave de negócio acha tudo sobre um pedido: a chamada que o criou, a mensagem que o liquidou no dia seguinte e as duas falhas no meio do caminho.

## Informe a chave uma vez

No começo do flow que recebe a chamada:

{{start}}

Dali em diante, todo evento dessa execução tem a chave, em `tenavu.business.key`: nos flows que ela chama, no error handler e em cada chamada.

Use o número de um registro, nunca um dado pessoal. Se a chave parece um número de cartão ou um e-mail, ela não é escrita. Um número longo é mais seguro com uma letra antes, como `O-1042`.

## Envie para a próxima aplicação

A chave não viaja sozinha. Adicione um cabeçalho à chamada:

{{headers}}

Esta linha está na chamada do [exemplo](outbound-calls.md). Se a outra aplicação tem o conector, ela pega a chave quando registra o começo da chamada: com um passo `server.start`, ou com os [eventos automáticos](automatic-events.md). Dali em diante, os eventos dela têm a mesma chave.

Para uma mensagem em JMS, use `TenavuLogger::businessProperties(…)` nas propriedades da mensagem. A outra aplicação pega a chave no `consumer.start`, ou com os eventos automáticos. Uma fila VM não leva a chave: informe de novo no `consumer.start`.

## Quem pode enviar uma chave

Uma aplicação aceita a chave que vem na chamada, a não ser que a camada dela seja `experience`: quem chama essa camada está fora da sua empresa. Mude com `tenavu.business_key.adopt`.

## Procure por ela

No CloudHub, procure a chave no log de cada aplicação. Para ver todas em uma busca só, [leve os eventos a um lugar só](send-the-events.md).
