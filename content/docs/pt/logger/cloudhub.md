# Ler no CloudHub 2.0

O conector vai dentro do jar da sua aplicação. Não há nada para instalar no CloudHub, nem appender para configurar: os eventos estão no log que você já abre.

## Publique como você faz hoje

Defina o ambiente no arquivo de propriedades que a aplicação carrega lá, ou [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). [Publicar no CloudHub 2.0](../errors/cloudhub.md) tem todos os passos do exemplo.

## Ache uma chamada

1. Abra os logs da aplicação no Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs).
2. Procure o correlation ID. Com o [tenavu-errors](../errors/index.md), toda resposta de erro tem o ID, em `correlationId`. O Mule também aceita o que o cliente envia em `X-Correlation-ID`.

Este é um pagamento recusado lá, encurtado:

{{event-error}}

| Para achar | Procure |
|---|---|
| uma chamada | o `tenavu.correlation_id` dela |
| tudo sobre um pedido | a [chave de negócio](follow-a-record.md) dele |
| as falhas | a mensagem do seu evento de erro, como `"Error handled"` no exemplo |
| um tipo de falha | o tipo, como `"HTTP:TIMEOUT"` |

Mantenha as aspas: na [busca do Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax), os dois-pontos têm um significado próprio.

Cada aplicação tem o seu log. O CloudHub guarda 100 MB ou 30 dias, o que vier primeiro. Para buscar em várias ao mesmo tempo, use a [busca de logs do Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs), que precisa do plano Advanced ou do Titanium, ou [leve os eventos a uma ferramenta sua](send-the-events.md).

## Mude o nível de um tipo de evento

Cada tipo de evento tem o próprio logger. Você muda o nível no Runtime Manager, como a MuleSoft mostra em [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories). Estes são os nomes para usar lá:

| Eventos | Logger |
|---|---|
| Chamadas que chegam, e o fim delas | `tenavu.logger.server` |
| Chamadas a outros sistemas por HTTP | `tenavu.logger.client.http` |
| Chamadas de outro conector | `tenavu.logger.client.` e o nome dele, como `db` |
| Mensagens lidas de uma fila, e flows iniciados por um agendamento ou um arquivo | `tenavu.logger.consumer` |
| Mensagens enviadas a uma fila | `tenavu.logger.producer.` e o conector, como `jms` |
| Passos seus | `tenavu.logger.internal` |
| Erros | `tenavu.logger.error` |
| Todos | `tenavu.logger` |

O nível de `tenavu.logger` vale para todos, e o de um nome mais exato vence. Você também pode dar a alguns eventos [um logger só seu](operations.md#um-logger-so-seu).

O CloudHub reinicia a aplicação quando você aplica. Você não precisa de uma nova versão dela.

Mude o nível lá, e não no seu `log4j2.xml`: [a MuleSoft diz](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system) que uma mudança nesse arquivo pode não aparecer nos logs do Runtime Manager.

## Mantenha os eventos no log do CloudHub

Se você tem um `log4j2.xml` próprio, nunca coloque `additivity="false"` em `tenavu.logger`, nem em um logger abaixo dele. No nosso teste no CloudHub, um appender de console próprio com essa opção perdeu todos os eventos, sem nenhum erro.

O log está vazio? Confira se a aplicação ainda envia os logs para a Anypoint Platform: [Disable or Enable Logging](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#disable-or-enable-logging). Por padrão, ela envia.

## O que é diferente da sua máquina

- O `service.name` é o nome da aplicação no CloudHub.
- Você não precisa de traces para seguir uma chamada: use o correlation ID. [O que é um trace, e onde ele fica](send-the-events.md#e-os-traces).

## O que foi testado lá

- **Mule 4.9.17, 4.9.24 e 4.13.2**, todos com Java 17: o exemplo e os eventos dele, lidos no log da aplicação.
- **O nível de um logger**, mudado no Runtime Manager, com 4.9.24 e duas réplicas.
- **Não testado:** as buscas desta página na tela do Runtime Manager. Lemos o log pela API dele.
