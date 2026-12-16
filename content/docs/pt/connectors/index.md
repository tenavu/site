# Quando falta alguma coisa

Alguns enganos não dão erro: a aplicação sobe, e alguma coisa não aparece. Ache o que você vê e confira a causa.

## O cliente recebe a resposta errada

| O que você vê | Causa provável |
|---|---|
| O texto de erro do Mule, às vezes com um endereço interno | O listener não tem [a nova resposta de erro](../errors/existing-application.md#3-troque-a-resposta-de-erro-de-cada-listener) |
| Sempre o mesmo 500 | Um handler seu é um `on-error-propagate` e [não preenche as três variáveis](../errors/existing-application.md#4-revise-os-handlers-que-voce-tem) |
| A resposta padrão, e não a sua | O `tenavu/errors.yaml` está [com outro nome ou em outra pasta](../errors/your-own-errors.md) |
| Um 500 `Internal error` para um erro seu | [O tipo dele não tem uma linha](../errors/your-own-errors.md#de-um-status-e-um-codigo-a-um-erro) no `tenavu/errors.yaml` |
| Um 411 para um `POST` sem corpo | O próprio CloudHub responde a um `POST` sem corpo e sem `Content-Length`, antes de chegar à sua aplicação. Essa resposta não é do tenavu-errors |
| Um flow responde de outro jeito | Esse flow tem o próprio `<error-handler>`, então [não usa o global](../errors/existing-application.md#4-revise-os-handlers-que-voce-tem) |

## O log não tem o que você espera

| O que você vê | Causa provável |
|---|---|
| Nenhum evento no log da aplicação | O seu `log4j2.xml` tem `additivity="false"` em `tenavu.logger`, ou o log está desligado. [Os eventos sumiram](#os-eventos-sumiram) |
| Nenhum evento, e um aviso de `com.tenavu.logger` | Um campo do elemento global do logger [está errado, ou diferente da propriedade dele](../logger/configuration.md#o-elemento-global) |
| Nem o começo nem o fim dos flows | Os eventos automáticos estão desligados. [Como conferir](../logger/automatic-events.md#confira-se-esta-ligado) |
| Nenhum evento do erro | O `loggerWritesEvent` é `true`, e [o handler não registra o erro](../errors/with-logger.md#2-registre-o-erro-no-seu-handler) ou a aplicação não tem o tenavu-logger |
| `[REDACTED]` no lugar do conteúdo | É XML ou CSV, [tem mais de 1 MiB](../logger/limits.md#tamanhos), ou uma regra esconde |
| Falta o número do pedido | Ele parece um número de cartão ou um e-mail, ou [outra regra da chave](../logger/find-a-call.md#o-que-pode-ser-uma-chave) deixou o número de fora |
| A próxima aplicação não tem o número do pedido | [O cabeçalho não está na chamada](../logger/find-a-call.md#envie-para-a-proxima-aplicacao), ou essa aplicação [não aceita](../logger/find-a-call.md#quem-pode-enviar-uma-chave) |
| Nenhuma linha de auditoria | Procure [`no audit event written`](../audit/three-outcomes.md#ele-nunca-derruba-o-seu-flow): o aviso diz o motivo. Sem aviso, confira se o logger `tenavu.audit` [está em `INFO`](../audit/find-a-line.md#nao-desligue-sem-querer) |

## Os eventos sumiram

Se você tem um `log4j2.xml` próprio, nunca coloque `additivity="false"` em `tenavu.logger`, `tenavu.audit`, nem em um logger abaixo deles. No nosso teste no CloudHub, um appender de console próprio com essa opção perdeu todos os eventos, sem nenhum erro.

O log está vazio? Confira se a aplicação ainda envia os logs para a Anypoint Platform: [Disable or Enable Logging](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#disable-or-enable-logging). Por padrão, ela envia.

## O circuito não faz o que você espera

| O que você vê | Causa provável |
|---|---|
| Ele nunca abre | `failureErrorTypes` está vazio, ou não tem o tipo do erro. [Quais erros contam](../circuit-breaker/install.md#2-ponha-a-chamada-dentro-do-scope) |
| Ele abre depois do que você definiu | Os números vêm de outro arquivo de propriedades: [deixe-os no arquivo de cada ambiente](../circuit-breaker/numbers.md#um-conjunto-para-cada-ambiente). Ou `minimumCalls` é maior que `windowSize` |
| Ele nunca fecha de novo | `successThreshold` é maior que `permittedCallsInHalfOpen`. [Escolhas que não funcionam](../circuit-breaker/numbers.md#escolhas-que-nao-funcionam) |
| O cliente recebe 500 com ele aberto | `TENAVU-CIRCUIT-BREAKER:OPEN` [não tem linha](../circuit-breaker/when-open.md#com-o-tenavu-errors) no `tenavu/errors.yaml` |

## A aplicação não sobe

Aqui existe um erro. Estas são as causas comuns:

- [`tenavu.environment.name`](../logger/install.md#3-diga-qual-e-o-ambiente) não está definido nesse ambiente.
- No `tenavu/errors.yaml`, uma chave que começa com `*` [está sem aspas](../errors/your-own-errors.md#mude-uma-resposta-padrao).
- Um arquivo que o seu cita, [para os erros](../errors/your-own-errors.md#compartilhe-as-linhas-da-sua-empresa) ou [para os dados](../logger/protect-your-data.md#uma-politica-para-a-empresa-toda), não está lá.
- Um passo de auditoria [está sem `outcome`](../audit/configuration.md#enganos-que-impedem-a-aplicacao-de-subir).
