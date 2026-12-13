# Registrar a chamada a outro sistema

Coloque a chamada dentro de `tenavu-logger:log-request`. Você recebe um evento antes e um depois, com quanto tempo levou e como terminou.

{{log-call}}

`peer` é o nome do sistema que você chama, como você quer ler no log. Este é o evento depois da chamada, quando o cartão foi recusado:

{{event-call}}

## O que ele faz com uma falha

- O segundo evento é um `ERROR`, com o tipo do erro.
- O erro segue para o seu error handler, como se o scope não estivesse ali.
- O texto do erro não está neste evento. Ele está no evento `error` que o seu handler escreve.

## O que cada conector informa

| Conector | O que você recebe |
|---|---|
| HTTP | o status: `http.response.status_code` |
| Database | a operação, as linhas que mudaram e o SQL state de uma falha: `db.operation.name`, `tenavu.db.affected_rows`, `db.response.status_code` |
| Web Service Consumer | o status e o código do SOAP fault: `http.response.status_code`, `rpc.status_code` |
| JMS, quando lê | a fila, o ID da mensagem e quantas vezes ela foi entregue: `messaging.destination.name`, `messaging.message.id`, `tenavu.messaging.delivery_count` |
| File e SFTP, quando leem | o tamanho: `file.size` |

Um comando SQL, os valores dele e o nome de um arquivo nunca são escritos. Uma chamada que publica uma mensagem escreve um evento, não dois.

## Bom saber

- Deixe só a chamada dentro do scope. O tempo é de tudo o que está nele.
- Se você precisa de um `target`, coloque no scope, como acima. Na chamada de dentro, o evento ficaria sem status.
- Dentro de `until-successful`, cada tentativa escreve os seus dois eventos.

[Operações](operations.md#log-request) tem todos os campos do scope.

Você também pode ter estes dois eventos [sem nenhum scope](automatic-events.md).
