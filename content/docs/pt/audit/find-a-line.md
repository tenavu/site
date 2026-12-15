# Achar quem fez alguma coisa

As linhas estão no log da sua aplicação, o que você já abre.

## Procure no log

Abra os logs da aplicação no Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs). Depois procure:

| Para achar | Procure |
|---|---|
| todas as linhas de auditoria | `"tenavu.audit"` |
| o que aconteceu com um registro | `"tenavu.audit" AND "O-1"` |
| o que um cliente fez | `"tenavu.audit" AND "my-client"` |
| o que foi recusado | `"tenavu.audit" AND "denied"` |
| o resto da história de uma linha | o `tenavu.correlation_id` dela |

Estas buscas seguem a [sintaxe de busca da MuleSoft](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax). [Limites](limits.md#o-que-foi-testado) diz até onde as testamos.

Cada aplicação tem o seu log. Com três APIs, procure na que fez a ação.

## Quanto tempo fica lá

> O CloudHub guarda 100 MB ou 30 dias de log, o que vier primeiro. Se a sua empresa precisa guardar a auditoria por mais tempo, [leve as linhas a outro lugar](keep-the-lines.md) desde o primeiro dia.

## Não desligue sem querer

As linhas vão para o logger `tenavu.audit`, em `INFO`. Se você colocar esse nome em `WARN` ou acima, em [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories), nenhuma linha é escrita.

O log está vazio? [Quando falta alguma coisa](../connectors/index.md#os-eventos-sumiram) diz o que mais conferir.
