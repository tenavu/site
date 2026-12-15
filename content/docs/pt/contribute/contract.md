# O contrato

O contrato é um documento, não um programa: você não precisa instalar nada. Ele diz o que os três conectores escrevem, para que uma busca só funcione no log de qualquer um deles. A versão 1.0 ainda é um rascunho.

Esta página diz o que cada campo significa e qual conector o escreve. Para mudar um, veja [até onde vai uma mudança no contrato](index.md#ate-onde-vai-uma-mudanca-no-contrato).

## O que ele tem

| Parte | O que diz | Leia mais |
|---|---|---|
| 1. O evento de log | o nome de cada campo, e quando ele aparece | [O evento](../logger/the-event.md) |
| 2. Como os dados são escondidos | o que nunca é escrito, e como uma empresa coloca as regras dela | [Esconder os seus campos](../logger/protect-your-data.md) |
| 3. A resposta de erro | o que o cliente recebe, e com qual status | [A resposta e o evento](../errors/answer-and-event.md) |
| 4. A linha de auditoria | quem fez o quê | [A linha de auditoria](../audit/the-line.md) |

O texto completo está em [docs/contract.md](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md), em inglês, com um [schema](https://github.com/tenavu/tenavu-contract/tree/main/schemas) para um programa conferir uma linha.

Os nomes vêm do [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/), quando ele tem um. Os outros começam com `tenavu.`.

Nas tabelas abaixo, "errors" é o tenavu-errors quando ele escreve a linha dele. [Com o tenavu-logger](../errors/with-logger.md), quem escreve a linha do erro é o logger. Um campo sem valor fica de fora.

## Quem escreveu a linha, e quando

| Campo | O que significa | Quem escreve |
|---|---|---|
| `timestamp` | quando, em UTC | os três |
| `severity_text`, `severity_number` | a gravidade, em palavra e em número: `DEBUG` é 5, `INFO` é 9, `WARN` é 13, `ERROR` é 17 | os três |
| `body` | a mensagem | os três |
| `service.name` | a aplicação | os três |
| `service.version` | a versão dela, de `tenavu.service.version` | os três |
| `deployment.environment.name` | o ambiente, de `tenavu.environment.name` | os três |
| `tenavu.api.layer` | a camada da API: `experience`, `process` ou `system`, da propriedade de mesmo nome | os três |
| `tenavu.contract.version` | a versão do contrato que a linha segue | os três |

## De qual chamada ela fala

| Campo | O que significa | Quem escreve |
|---|---|---|
| `tenavu.correlation_id` | o ID que o Mule dá à chamada | os três |
| `tenavu.business.key` | o pedido ou o registro. [Achar uma chamada ou um pedido](../logger/find-a-call.md#informe-a-chave-uma-vez) | logger, audit |
| `tenavu.client.id` | a aplicação que chamou, no começo da chamada | logger |
| `user.id` | a pessoa. Sempre escondida no log; na auditoria, até [você permitir](../audit/who-did-it.md#a-pessoa) | logger, audit |
| `trace_id`, `span_id` | o trace, quando o Mule dá um ao passo | logger |

## Em que ponto do flow

| Campo | O que significa | Quem escreve |
|---|---|---|
| `tenavu.trace_point` | o momento: o começo ou o fim de um flow, uma chamada, um passo ou um erro. [A lista](../logger/the-event.md#pontos-do-flow) | logger, errors |
| `tenavu.flow.name` | o flow | logger |
| `tenavu.component.path` | o processador: o flow e a posição dele no flow | logger, errors |
| `code.file.path`, `code.line.number` | o arquivo e a linha desse processador | logger, errors |
| `tenavu.process.stage` | a etapa do negócio, como `card_authorisation` | logger |
| `tenavu.trigger` | o que iniciou um flow que nenhuma chamada HTTP iniciou: uma mensagem, um timer, um e-mail, um arquivo | logger |
| `otel.event.name` | um nome fixo para buscar. Na auditoria é sempre `tenavu.audit` | logger, audit |

## Como terminou

| Campo | O que significa | Quem escreve |
|---|---|---|
| `tenavu.outcome` | o resultado: `success`, `failure`, `partial`, `skipped`, `not_found`, `denied`, ou um seu. Na auditoria, só `success`, `failure` ou `denied` | logger, audit |
| `tenavu.outcome_category` | quem precisa agir quando não deu certo: `business` (a chamada não foi aceita) ou `technical` (um sistema falhou) | logger |
| `tenavu.duration_ms` | quanto tempo o flow ou a chamada levou, em milissegundos | logger |
| `http.response.status_code` | o status HTTP | logger, errors |
| `tenavu.summary` | as etapas, as chamadas e o erro do flow inteiro, no fim dele | logger |

## A chamada que chega e as que saem

Só o tenavu-logger escreve estes:

| Campo | O que significa |
|---|---|
| `http.request.method`, `http.route` | o método e a rota da chamada que chega |
| `http.request.body.size`, `http.response.body.size`, `messaging.message.body.size` | o tamanho em bytes, quando o Mule já sabe |
| `tenavu.media_type` | o tipo do conteúdo, como `application/json` |
| `url.query`, `http.request.header.`, `http.response.header.` | a query, e os cabeçalhos [da sua lista](../logger/configuration.md#dados) ou da lista padrão, cada um com o nome depois do ponto. Só em `DEBUG` |
| `server.service.name` | o sistema que você chamou, com o nome que você deu |
| `tenavu.connector` | o conector da chamada, como `http`, `db` ou `jms` |
| `db.operation.name`, `tenavu.db.affected_rows` | a operação no banco, e quantas linhas ela mudou |
| `db.response.status_code`, `tenavu.db.vendor_code` | o código de um erro do banco: o padrão, e o daquele banco |
| `rpc.system.name`, `rpc.status_code`, `tenavu.soap.fault.subcode` | uma chamada SOAP, e os códigos da falha dela |
| `messaging.system.name`, `messaging.destination.name`, `messaging.message.id` | o sistema de mensagens, a fila e o ID da mensagem |
| `tenavu.messaging.redelivered`, `tenavu.messaging.delivery_count` | se a mensagem já tinha sido entregue, e quantas vezes |
| `file.size` | o tamanho de um arquivo que foi lido, em bytes |

## O erro

Alguns destes dizem no log o que o cliente recebeu. Nesses, a tabela diz o campo da [resposta de erro](../errors/answer-and-event.md) com o mesmo valor.

| Campo | O que significa | Quem escreve |
|---|---|---|
| `error.type` | o erro do Mule, como `HTTP:TIMEOUT` | logger, errors |
| `exception.message` | o texto do erro, com os dados escondidos. Não aparece em um erro de banco nem em uma falha SOAP, porque pode repetir os seus dados | logger |
| `exception.stacktrace` | o stack trace do Java, só em `DEBUG` | logger |
| `tenavu.upstream.body` | o que o outro sistema respondeu, com os dados escondidos | logger |
| `tenavu.problem.type` | o tipo do problema: na resposta, `type` | logger, errors |
| `tenavu.problem.code` | o código de erro da empresa: na resposta, `code` | logger, errors |
| `tenavu.problem.origin` | a aplicação que encontrou o problema: na resposta, `origin` | logger |
| `tenavu.problem.causes`, `tenavu.problem.causes_omitted` | cada rota que falhou, e quantas ficaram de fora: na resposta, `causes`, `causes_omitted` | logger |

O `correlationId` da resposta é o `tenavu.correlation_id`: quando o cliente manda esse ID, você acha a linha.

## A auditoria

Só o tenavu-audit escreve estes:

| Campo | O que significa |
|---|---|
| `tenavu.audit.client.id` | a aplicação que fez, ou `anonymous` |
| `tenavu.audit.action` | o que foi feito, como `update` |
| `tenavu.audit.resource.type` | o tipo do registro, como `order` |
| `tenavu.audit.resource.id` | o número do registro |

## Os dados, e a própria linha

| Campo | O que significa | Quem escreve |
|---|---|---|
| `tenavu.content` | o que você escolheu colocar no log | logger |
| `tenavu.payload` | a mensagem inteira, só em `DEBUG` e só quando você liga | logger |
| `tenavu.masked_fields` | quais campos foram escondidos, nunca os valores | os três |
| `tenavu.truncated` | a linha ficou grande demais: o logger cortou, ou a auditoria avisa que uma ferramenta pode cortar | logger, audit |
| `tenavu.debug_session` | uma linha a mais, de [uma chamada que você segue em detalhe](../logger/debug-one-request.md) | logger |

Você pode colocar campos seus em um evento de log, com [`attributes`](../logger/the-event.md#campos-que-voce-preenche). O nome deles não pode começar com `tenavu.` nem com `otel.`.

## O que nunca é escrito

Em uma linha de log ou de auditoria, nenhuma configuração desliga isto:

- Um campo com nome de senha, token ou chave é removido.
- Um número de cartão nunca aparece inteiro: no máximo, os quatro últimos dígitos.
- A mensagem inteira e o stack trace nunca aparecem em `INFO` ou acima.

E-mails, IBANs, telefones e endereços IP também são escondidos. Só o tenavu-logger pode mudar isso, com uma política. A única exceção é a pessoa na auditoria, quando você permite. Tudo isto conhece nomes e formatos, então não é uma garantia: veja [o que pode passar](../logger/protect-your-data.md#o-que-pode-passar).

## Quando o contrato muda

Um campo que sai, ou que muda de nome ou de significado, pede uma versão major nova. Um campo novo e opcional pede uma minor. Enquanto a 1.0 for um rascunho, ela ainda pode mudar.
