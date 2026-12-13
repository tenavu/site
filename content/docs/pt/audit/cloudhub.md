# Ler no CloudHub 2.0

O conector vai dentro do jar da sua aplicação. Não há nada para instalar no CloudHub, e as linhas estão no log que você já abre.

## Publique como você faz hoje

Defina o ambiente no arquivo de propriedades que a aplicação carrega lá, ou [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). [Publicar no CloudHub 2.0](../errors/cloudhub.md) tem todos os passos do exemplo.

## Ache quem fez

Abra os logs da aplicação no Runtime Manager: [Viewing Log Data for Deployed Apps](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs). Depois procure:

| Para achar | Procure |
|---|---|
| todas as linhas de auditoria | `"tenavu.audit"` |
| o que aconteceu com um registro | `"tenavu.audit" AND "O-1"` |
| o que um cliente fez | `"tenavu.audit" AND "my-client"` |
| o que foi recusado | `"tenavu.audit" AND "denied"` |
| o resto da história de uma linha | o `tenavu.correlation_id` dela |

Estas buscas seguem a [sintaxe de busca da MuleSoft](https://docs.mulesoft.com/cloudhub-2/ch2-log-search-syntax). Lemos o log pela API do Runtime Manager e não as testamos na tela dele.

Cada aplicação tem o seu log. Com três APIs, procure na que fez a ação.

## Quanto tempo fica lá

> O CloudHub guarda 100 MB ou 30 dias de log, o que vier primeiro. Se a sua empresa precisa guardar a auditoria por mais tempo, [leve as linhas a outro lugar](keep-the-lines.md) desde o primeiro dia.

## Não desligue sem querer

As linhas vão para o logger `tenavu.audit`, em `INFO`. Se você colocar esse nome em `WARN` ou acima, em [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories), nenhuma linha é escrita.

## O que foi testado lá

No CloudHub 2.0, com Mule 4.9.17 e Java 17, em 13 de dezembro de 2026:

- o exemplo, com um cartão recusado;
- as três APIs de teste. A de processo e a de sistema gravaram auditoria, com os três resultados: um pedido criado, um cancelamento que chegou tarde e uma credencial que não foi aceita.
