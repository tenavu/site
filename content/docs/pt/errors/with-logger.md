# Usar com o tenavu-logger

Sozinho, este conector escreve um evento curto: o tipo e o status. Com o [tenavu-logger](../logger/index.md) na aplicação, quem escreve é o logger, e o evento também tem a mensagem do erro, as causas e o corpo do sistema que você chamou por HTTP, tudo mascarado. Em um erro de banco ou em um SOAP fault a mensagem fica de fora, porque ela pode repetir os seus dados.

## 1. Deixe o evento para o logger

{{config-logger}}

Com `loggerWritesEvent="true"`, o tenavu-errors não escreve nenhum evento.

## 2. Registre o erro no seu handler

O passo 3 deste handler é a única diferença para [o handler sem o logger](existing-application.md#2-use-o-conector-no-seu-error-handler):

{{handler-logger}}

- `firstHandling` só é verdadeiro na primeira vez em que uma falha é tratada, então há um evento para cada falha.
- O `try` está ali para que um log que falha nunca mude a resposta do cliente.

## Se os dois não combinam

| Você tem | O que acontece |
|---|---|
| o logger, sem `loggerWritesEvent` | o tenavu-errors escreve o evento curto dele |
| `loggerWritesEvent="true"`, sem o logger | A aplicação sobe com um aviso, e nenhum evento é escrito |

Você também pode [importar este handler](shipped-handler.md), já pronto.
