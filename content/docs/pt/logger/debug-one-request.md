# Ver mais de uma chamada

Às vezes você precisa dos cabeçalhos ou do payload, e não pode ligar `DEBUG` para todo mundo. Uma sessão de debug faz isso para um cliente, um pedido ou uma chamada, e termina sozinha.

## Ligue

Adicione estas propriedades à aplicação, no Runtime Manager. Elas não estão no exemplo. A MuleSoft mostra como: [Changing App Behavior with Properties](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props).

```properties
tenavu.debug.business_keys=O-1042
tenavu.debug.until=2026-12-14T18:30:00Z
```

O log também precisa deixar essas linhas passarem. No Runtime Manager, coloque a categoria `tenavu.logger.debug` em `DEBUG`. A MuleSoft mostra como: [Configure Log Levels and Categories](https://docs.mulesoft.com/cloudhub-2/ch2-manage-app-logs#configure-log-levels-and-categories). O CloudHub reinicia a aplicação. O exemplo já tem isso no `log4j2.xml`.

Cada evento desse pedido que tem mais para mostrar ganha agora um segundo, com `tenavu.debug_session` e mais detalhes. Ele tem os cabeçalhos que você permite, a query string e o stack trace de um erro. Com `tenavu.payload.enabled=true`, tem também o payload. Tudo mascarado.

## Escolha o que seguir

| Propriedade | Segue |
|---|---|
| `tenavu.debug.business_keys` | uma [chave de negócio](find-a-call.md#informe-a-chave-uma-vez) |
| `tenavu.debug.client_ids` | um cliente, pelo cabeçalho `client_id` |
| `tenavu.debug.correlation_ids` | uma chamada |

Separe os valores com vírgulas: no máximo 10, contando as três propriedades juntas.

- O cliente é lido no `server.start`. Um flow sem começo, automático ou seu, não consegue seguir um cliente.
- Uma chave de negócio segue o começo que a pegou e os eventos depois dele, não os de antes.

> **Quem chama a sua API pode escolher esses valores.** Quem souber o ID, a chave ou o cliente que você segue também liga o detalhe para as próprias chamadas. Deixe o tempo curto.

## Termina sozinha

- `tenavu.debug.until` é obrigatória e pode ser no máximo 24 horas à frente. Escreva `Z` para UTC, ou o fuso, como `+01:00`.
- Cada valor escreve no máximo 1.000 linhas extras em cada réplica.
- Depois do fim, a aplicação volta a funcionar como antes, mesmo com as propriedades ainda lá.
