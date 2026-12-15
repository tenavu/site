# Configuração

Um valor errado impede a aplicação de subir, e a mensagem diz qual é a propriedade. Um valor errado no elemento global aparece no primeiro evento, como um aviso no log, e nenhum evento é escrito. Um `environmentName` vazio faz o mesmo. Estes campos aceitam um texto ou uma propriedade, e não uma expressão.

## O elemento global

{{config}}

Cada campo é opcional quando a propriedade dele está definida. Se você preenche os dois com valores diferentes, nenhum evento é escrito, e um aviso diz qual é.

| Campo | Propriedade |
|---|---|
| `environmentName` | `tenavu.environment.name` |
| `serviceVersion` | `tenavu.service.version` |
| `apiLayer` | `tenavu.api.layer` |
| `payloadEnabled` | `tenavu.payload.enabled` |
| `logHeaders` | `tenavu.log.headers` |
| `summaryEnabled` | `tenavu.summary.enabled` |
| `businessKeyAdopt` | `tenavu.business_key.adopt` |

## O que cada evento diz

| Propriedade | Padrão | O que faz |
|---|---|---|
| `tenavu.environment.name` | Obrigatória | O ambiente, como `dev` |
| `tenavu.service.version` | Não escrita | A versão da sua aplicação |
| `tenavu.api.layer` | Não escrita | `experience`, `process` ou `system` |
| `tenavu.summary.enabled` | `true` | O fim de um flow tem [um resumo](the-event.md#o-resumo) |
| `tenavu.business_key.adopt` | `true`, e `false` na camada `experience` | Aceita a [chave de negócio](find-a-call.md#informe-a-chave-uma-vez) que vem na chamada |

## Eventos automáticos

| Propriedade | Padrão | O que faz |
|---|---|---|
| `tenavu.trace.flows.enabled` | `false` | Escreve o começo e o fim de cada flow |
| `tenavu.trace.flows.exclude` | Nenhum | Flows sem começo e fim automáticos. As chamadas deles ainda são escritas |
| `tenavu.trace.calls.enabled` | `false` | Escreve cada chamada a outro sistema |
| `tenavu.trace.calls.connectors` | Todos | `http`, `wsc`, `db`, `jms`, `vm`, `anypoint-mq`, `sftp`, `file` |
| `tenavu.trace.peers.<configuração>` | Não escrita | O nome do sistema que essa configuração chama |

## Dados

| Propriedade | Padrão | O que faz |
|---|---|---|
| `tenavu.policy.mode` | `default` | Com `strict`, só os campos de `allow` podem ser lidos |
| `tenavu.policy.hash_key` | Nenhuma | A chave do `hash`. É um segredo. Também pode vir do módulo Secure Configuration Properties da MuleSoft, como `secure::tenavu.policy.hash_key`. Isso não foi testado |
| `tenavu.payload.enabled` | `false` | Deixa um evento `DEBUG` ter o payload |
| `tenavu.log.headers` | `content-type`, `accept`, `user-agent`, `x-correlation-id` | Os cabeçalhos que um evento `DEBUG` tem. A sua lista substitui esta. Um que é sempre protegido, como `authorization`, nunca é escrito |

## Uma chamada em detalhe

| Propriedade | O que faz |
|---|---|
| `tenavu.debug.client_ids`, `tenavu.debug.business_keys`, `tenavu.debug.correlation_ids` | [O que seguir](debug-one-request.md) |
| `tenavu.debug.until` | Quando termina, no máximo 24 horas à frente |

## Arquivos

| Arquivo | O que é |
|---|---|
| `tenavu/policy.yaml` | [A política](protect-your-data.md) da aplicação |
| `tenavu/policies/<nome>.yaml` | Uma política da empresa, usada com `extends` |
| `tenavu/packs/<nome>.yaml` | Uma lista de nomes, usada com `packs`. O nome dela precisa de um `-` |

## Níveis

{{levels}}

Aqui o nível só deixa um evento passar. Quem diz como ele é escrito é o `level` do passo. Por isso, os detalhes de `DEBUG` precisam de um passo com `level="DEBUG"` ou de [uma sessão de debug](debug-one-request.md).
