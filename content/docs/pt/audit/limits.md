# Limites

## O que ele não faz

- Não guarda as linhas, não assina e não garante que elas cheguem. [O que fazer](keep-the-lines.md).
- Não confere quem chama. [Quem confere](who-did-it.md#de-onde-vem-o-cliente).
- Não registra os valores de antes e depois de uma mudança.
- Não descobre sozinho que algo foi recusado. Você escreve o resultado.
- Não lê o usuário de um token, nem o cliente de uma política do API Manager.
- Não lê a política de dados da sua empresa (`tenavu/policy.yaml`), como faz o tenavu-logger.
- Não tem `trace_id`. Use o correlation ID.

## Nos extremos

- Cada vez que o passo roda, ele escreve uma linha. Uma ação tentada três vezes pode ter três.
- Um `resourceId` ou `businessKey` que vem de um stream que só pode ser lido uma vez fica de fora, para o seu flow ainda poder ler.
- Uma mensagem com mais de 500 caracteres é cortada, com `...` no fim.
- Uma linha com mais de 7168 bytes é escrita inteira, com `tenavu.truncated`.

## O que foi testado

- **No CloudHub 2.0, com Mule 4.9.17 e Java 17, em 13 de dezembro de 2026:** o exemplo, com um cartão recusado, e as três APIs de teste. A de processo e a de sistema gravaram auditoria, com os três resultados: um pedido criado, um cancelamento que chegou tarde e uma credencial que não foi aceita.
- **No CloudHub 2.0, com Mule 4.13.2, em 13 de dezembro de 2026:** as linhas de uma chamada foram para outra aplicação nossa, e a linha de auditoria estava entre elas.
- **Mule 4.9.0 Community Edition:** os testes do próprio conector e o exemplo.

## O que não foi testado

- Uma ferramenta comercial de log no fim do caminho.
- As buscas de [Achar quem fez alguma coisa](find-a-line.md) na tela do Runtime Manager. Lemos o log pela API dele.
- O volume de uma aplicação real.

## O que vale para todos os conectores

- [O tempo que eles somam a uma chamada](../connectors/time.md).
- [O que olhar quando falta alguma coisa](../connectors/index.md).
- [Como remover um](../connectors/remove.md).
