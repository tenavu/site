# A linha de auditoria

Uma linha de JSON, sempre em `INFO`, mesmo quando a ação foi recusada. Esta é do CloudHub 2.0:

{{line-all}}

## Os campos

| Campo | Sempre | O que é |
|---|---|---|
| `timestamp` | sim | quando, em UTC |
| `severity_text`, `severity_number` | sim | `INFO` e 9 |
| `body` | sim | a sua `message`, ou a ação e o tipo do registro |
| `otel.event.name` | sim | `tenavu.audit`. Use para separar a auditoria do resto |
| `service.name` | sim | a aplicação |
| `service.version` | não | a versão da aplicação |
| `deployment.environment.name` | sim | o ambiente |
| `tenavu.contract.version` | sim | `1.0`, a versão deste formato |
| `tenavu.correlation_id` | sim | o ID da chamada |
| `tenavu.api.layer` | não | `experience`, `process` ou `system` |
| `tenavu.business.key` | não | o pedido ou pagamento a que a chamada se refere |
| `tenavu.audit.client.id` | sim | o cliente, ou `anonymous` |
| `tenavu.audit.action` | sim | o que foi feito |
| `tenavu.audit.resource.type` | sim | o tipo do registro |
| `tenavu.audit.resource.id` | não | o número do registro |
| `tenavu.outcome` | sim | `success`, `failure` ou `denied` |
| `user.id` | não | a pessoa, ou `[REDACTED]` |
| `tenavu.masked_fields` | não | o que foi escondido ou ficou de fora |
| `tenavu.truncated` | não | a linha tem mais de 7168 bytes, e uma ferramenta pode cortar |

O formato está no [contrato](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md#4-audit-event), que os três conectores compartilham.

## Você não pode acrescentar um campo

Os campos são iguais em toda aplicação, para uma busca só valer em todas. Quando precisar de mais, como o valor ou a filial de um pagamento, coloque em [um evento do log](../logger/the-event.md#campos-que-voce-preenche) ao lado da auditoria. O correlation ID junta os dois.

## O que é escondido

- **Na mensagem:** senhas, tokens, números de cartão, e-mails, telefones e outros formatos conhecidos viram `[REDACTED]`.
- **No número de um registro:** nada é escondido pela metade. Se ele parece um desses, o campo fica de fora.
- **O usuário:** sempre escondido, até [você permitir](who-did-it.md#a-pessoa).
