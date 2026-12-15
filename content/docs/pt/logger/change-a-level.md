# Mudar o nível de um tipo de evento

Cada tipo de evento tem o próprio logger. Você muda o nível no Runtime Manager, como a MuleSoft mostra em [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories). O CloudHub reinicia a aplicação quando você aplica. Você não precisa de uma nova versão dela.

## Os nomes para usar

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

## Não no seu log4j2.xml

Mude o nível no Runtime Manager, e não no seu `log4j2.xml`: [a MuleSoft diz](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system) que uma mudança nesse arquivo pode não aparecer nos logs do Runtime Manager.

Se você tem um `log4j2.xml` próprio, nunca coloque `additivity="false"` em `tenavu.logger`, nem em um logger abaixo dele. [Os eventos sumiram](../connectors/index.md#os-eventos-sumiram) diz por quê.

Para ver as linhas de debug de uma chamada, há um logger próprio: [Ver mais de uma chamada](debug-one-request.md).
