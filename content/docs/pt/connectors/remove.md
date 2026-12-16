# Remover um conector

Os conectores ficam dentro da sua aplicação e não guardam nada fora dela. Para remover um, tire os passos e a dependência dele. As linhas que já estão no seu log continuam lá.

## Em qualquer um deles

1. Remova dos seus flows os passos do conector, e o elemento global dele.
2. Remova o `xmlns` e o par dele em `xsi:schemaLocation`.
3. Remova a dependência do `pom.xml`.
4. Remova as propriedades dele. Mantenha `tenavu.environment.name`, `tenavu.service.version` e `tenavu.api.layer` enquanto o tenavu-logger, o tenavu-errors ou o tenavu-audit estiver lá: os três leem essas propriedades.

O correlation ID do Mule não vem dos conectores, então ele continua.

## tenavu-errors

- Coloque o seu próprio error handler no lugar do global, e o seu próprio `<http:error-response>` em cada listener. Sem eles, o cliente recebe o texto de erro do Mule, que pode ter um endereço interno. Troque também o `<on-error ref>` dos flows que usam o global, e remova o `<import>` do handler pronto, se tiver.
- Remova o `tenavu/errors.yaml`.
- Se o tenavu-logger ficar, [registre o erro no seu próprio handler](../logger/install.md#5-escreva-os-erros). Guarde o status da resposta na variável `httpStatus`, para [o fim do flow](../logger/operations.md#como-um-fim-e-decidido) dizer o status certo. Remova `tenavuErrorStatus` dos seus handlers, porque ela vence a `httpStatus`.
- Avise os seus clientes antes: o corpo dos erros muda, e alguns status também.

## tenavu-logger

- Remova o scope `log-request` e mantenha a chamada que está dentro dele. Se o scope tem um `target`, passe para a chamada: sem ele, a resposta toma o lugar do seu payload.
- Remova o `TenavuLogger::` dos cabeçalhos das suas chamadas e das propriedades das suas mensagens JMS. A próxima aplicação deixa de receber o número do pedido.
- Remova o `tenavu/policy.yaml`. Remova os loggers `tenavu.logger` do seu `log4j2.xml` só se o tenavu-errors não ficar: ele escreve o evento dele em `tenavu.logger.error`.
- Se o tenavu-errors ficar, remova o `loggerWritesEvent="true"` e o passo que registra o erro. Com esse campo, [nenhum evento é escrito](../errors/with-logger.md#se-os-dois-nao-combinam). Se você importa o handler pronto, [importe o `tenavu/errors.xml` no lugar](../errors/shipped-handler.md).
- Mude as buscas e os alertas que leem os campos dele.

## tenavu-audit

- Nada mais registra quem fez o quê. Antes de remover, pergunte quem usa essas linhas.
- Remova o logger `tenavu.audit` do seu `log4j2.xml`, se tiver um.

## tenavu-circuit-breaker

- Remova o scope `execute` e mantenha a chamada que está dentro dele. As chamadas voltam a ser feitas mesmo quando o outro sistema continua falhando.
- Remova a linha de `TENAVU-CIRCUIT-BREAKER:OPEN` do `tenavu/errors.yaml`, e as propriedades dos números dele.
