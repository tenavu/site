# Quando falta alguma coisa

Alguns enganos não dão erro: a aplicação sobe, e alguma coisa não aparece. Ache o que você vê e confira a causa.

## O cliente recebe a resposta errada

| O que você vê | Causa provável |
|---|---|
| O texto de erro do Mule, às vezes com um endereço interno | O listener não tem [a nova resposta de erro](../errors/existing-application.md#3-troque-a-resposta-de-erro-de-cada-listener) |
| Sempre o mesmo 500 | Um handler seu é um `on-error-propagate` e [não preenche as três variáveis](../errors/existing-application.md#4-revise-os-handlers-que-voce-tem) |
| A resposta padrão, e não a sua | O `tenavu/errors.yaml` está [com outro nome ou em outra pasta](../errors/your-own-errors.md) |
| Um 500 `Internal error` para um erro seu | [O tipo dele não tem uma linha](../errors/your-own-errors.md#de-um-status-e-um-codigo-a-um-erro) no `tenavu/errors.yaml` |
| Um flow responde de outro jeito | Esse flow tem o próprio `<error-handler>`, então [não usa o global](../errors/existing-application.md#4-revise-os-handlers-que-voce-tem) |

## O log não tem o que você espera

| O que você vê | Causa provável |
|---|---|
| Nenhum evento no CloudHub | O seu `log4j2.xml` tem [`additivity="false"` em `tenavu.logger`](../logger/cloudhub.md#mantenha-os-eventos-no-log-do-cloudhub) |
| Nenhum evento, e um aviso de `com.tenavu.logger` | Um campo do elemento global do logger [está errado, ou diferente da propriedade dele](../logger/configuration.md#o-elemento-global) |
| Nem o começo nem o fim dos flows | Os eventos automáticos estão desligados. [Como conferir](../logger/automatic-events.md#confira-se-esta-ligado) |
| Nenhum evento do erro | O `loggerWritesEvent` é `true`, e [o handler não registra o erro](../errors/with-logger.md#2-registre-o-erro-no-seu-handler) ou a aplicação não tem o tenavu-logger |
| `[REDACTED]` no lugar do conteúdo | É XML ou CSV, [tem mais de 1 MiB](../logger/limits.md#tamanhos), ou uma regra esconde |
| Falta o número do pedido | Ele parece um número de cartão ou um e-mail, ou [outra regra da chave](../logger/follow-a-record.md#o-que-pode-ser-uma-chave) deixou o número de fora |
| A próxima aplicação não tem o número do pedido | [O cabeçalho não está na chamada](../logger/follow-a-record.md#envie-para-a-proxima-aplicacao), ou essa aplicação [não aceita](../logger/follow-a-record.md#quem-pode-enviar-uma-chave) |
| Nenhuma linha de auditoria | Procure [`no audit event written`](../audit/three-outcomes.md#ele-nunca-derruba-o-seu-flow): o aviso diz o motivo. Sem aviso, confira se o logger `tenavu.audit` [está em `INFO`](../audit/cloudhub.md#nao-desligue-sem-querer) |

## A aplicação não sobe

Aqui existe um erro. Estas são as causas comuns:

- [`tenavu.environment.name`](../logger/install.md#3-diga-qual-e-o-ambiente) não está definido nesse ambiente.
- No `tenavu/errors.yaml`, uma chave que começa com `*` [está sem aspas](../errors/your-own-errors.md#mude-uma-resposta-padrao).
- Um arquivo que o seu cita, [para os erros](../errors/your-own-errors.md#compartilhe-as-linhas-da-sua-empresa) ou [para os dados](../logger/protect-your-data.md#uma-politica-para-a-empresa-toda), não está lá.
- Um passo de auditoria [está sem `outcome`](../audit/configuration.md#enganos-que-impedem-a-aplicacao-de-subir).
