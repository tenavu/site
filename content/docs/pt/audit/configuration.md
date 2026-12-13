# Configuração

## O elemento global

É obrigatório, um para cada aplicação:

{{config-small}}

| Campo | Padrão | O que faz |
|---|---|---|
| `name` | Obrigatório | O nome para o `config-ref` |
| `releaseUserId` | `false` | Com `true`, a linha tem [o usuário](who-did-it.md#a-pessoa). Não aceita expressão, mas aceita uma `${property}` |

## As propriedades

São as mesmas do tenavu-logger e do tenavu-errors:

| Propriedade | Padrão | O que faz |
|---|---|---|
| `tenavu.environment.name` | Obrigatória | O ambiente, como `dev` |
| `tenavu.service.version` | Não escrita | A versão da sua aplicação |
| `tenavu.api.layer` | Não escrita | `experience`, `process` ou `system` |

## O passo

O `tenavu-audit:audit` escreve uma linha. Ele não devolve nada e não muda o payload, os atributos nem as variáveis.

| Campo | Obrigatório | O que é |
|---|---|---|
| `config-ref` | sim | O elemento global |
| `action` | sim | O que foi feito. `UPDATE` vira `update` |
| `resourceType` | sim | O tipo do registro. `Purchase Order` vira `purchase_order` |
| `outcome` | sim | `success`, `failure` ou `denied`, em minúsculas |
| `resourceId` | não | O número do registro, com no máximo 128 caracteres |
| `businessKey` | não | O pedido ou pagamento a que a chamada se refere, com no máximo 128 caracteres |
| `clientId` | não | O cliente. O padrão é o cabeçalho `client_id` |
| `userId` | não | A pessoa. `[REDACTED]` até você permitir |
| `message` | não | Uma frase sua. O padrão é a ação e o tipo do registro, como `cancel order` |

`resourceId` e `businessKey` são escritos inteiros ou ficam de fora. Um valor que parece um número de cartão, um e-mail ou um telefone não entra, e o `tenavu.masked_fields` avisa.

## Enganos que impedem a aplicação de subir

| Engano | Mensagem |
|---|---|
| Sem ambiente | `tenavu-audit: tenavu.environment.name is not set` |
| Outra camada | `tenavu-audit: tenavu.api.layer must be experience, process or system` |

Um passo sem `outcome`, ou uma aplicação sem o elemento global, também não sobe.

## Loggers

| Logger | O que vai para ele |
|---|---|
| `tenavu.audit` | As linhas, em `INFO` |
| `com.tenavu.audit` | O aviso de que [uma linha não foi escrita](three-outcomes.md#ele-nunca-derruba-o-seu-flow) |
