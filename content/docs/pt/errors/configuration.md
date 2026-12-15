# Configuração

## Propriedades

Defina em um arquivo de propriedades que a aplicação carrega, ou na aba Properties [do CloudHub](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). A aba vence o arquivo. Uma propriedade de sistema também funciona.

| Propriedade | Obrigatória | Padrão | O que faz |
|---|---|---|---|
| `tenavu.environment.name` | sim | | O ambiente em cada evento, como `dev` ou `prod` |
| `tenavu.service.version` | não | não escrita | A versão da sua aplicação em cada evento |
| `tenavu.api.layer` | não | não escrita | `experience`, `process` ou `system` |
| `tenavu.errors.type_base` | não | `urn:tenavu:problem:` | O começo do `type` de cada resposta. Uma URI absoluta |
| `tenavu.errors.trusted_type_bases` | não | nenhuma | As suas APIs [cujos erros podem chegar ao cliente](another-api.md). Separe com vírgulas, e termine cada uma em `/` ou `:` |

O nome da aplicação, em `origin` e em `service.name`, é o `app.name` do próprio Mule.

## Arquivos

| Arquivo | Quem escreve | O que é |
|---|---|---|
| `src/main/resources/tenavu/errors.yaml` | você, opcional | [Os seus erros](your-own-errors.md) |
| `tenavu/errors/<nome>.yaml` em um jar | a sua empresa, opcional | Linhas que várias aplicações compartilham |
| `tenavu/errors.xml`, `tenavu/errors-with-logger.xml` | vem no conector, opcional | [Um handler pronto para importar](shipped-handler.md) |

## O elemento de configuração

Um para cada aplicação, junto dos seus outros elementos globais:

{{config}}

| Atributo | Tipo | Padrão | O que faz |
|---|---|---|---|
| `name` | texto | obrigatório | O nome para o `config-ref` |
| `loggerWritesEvent` | `true` ou `false`, sem expressão | `false` | Com `true`, o conector não escreve evento, porque o logger escreve |

## Variáveis

| Variável | Quem define | O que guarda |
|---|---|---|
| `tenavuErrorStatus` | o handler | o status HTTP, um número |
| `tenavuErrorBody` | o handler | a resposta, em `application/problem+json` |
| `tenavuErrorHeaders` | o handler | um objeto com `Retry-After`, ou vazio |
| `tenavuErrorList` | você, opcional | os itens do [campo `errors`](your-own-errors.md#diga-qual-campo-esta-errado) |

Elas continuam definidas depois de um `on-error-continue`. Se o flow segue, remova as variáveis, ou uma falha mais à frente pode enviar um valor antigo.

## Enganos que impedem a aplicação de subir

O conector confere a configuração quando a aplicação começa. Ela não sobe, e o log tem a mensagem:

| Engano | Mensagem |
|---|---|
| Sem ambiente | `tenavu-errors: tenavu.environment.name is not set` |
| Outra camada | `tenavu-errors: tenavu.api.layer must be experience, process or system` |
| Uma base que não é uma URI absoluta, como `errors` | `tenavu-errors: tenavu.errors.type_base must be an absolute URI` |
| Uma base confiável com o final errado | `tenavu-errors: tenavu.errors.trusted_type_bases: every base must end in / or :` |
| Uma chave com `*` e sem aspas | `tenavu/errors.yaml: it cannot be read as YAML`, e o tipo do erro |
| Um status que não é permitido | `tenavu/errors.yaml: row PAYMENT:OVER_LIMIT: status must be from 400 to 599 and not 408` |
| Um slug padrão com outro status | `tenavu/errors.yaml: row PAYMENT:OVER_LIMIT: the slug conflict has a fixed status and title; use a slug of your own to change them` |
| Um catálogo que não está lá | `tenavu/errors/acme-errors.yaml: named by tenavu/errors.yaml and not on the classpath` |

Dois enganos **não** impedem: um listener sem [o bloco de erro](existing-application.md#3-troque-a-resposta-de-erro-de-cada-listener) e uma tabela na pasta errada.
