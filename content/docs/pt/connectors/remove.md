# Remover um conector

Os conectores ficam dentro da sua aplicação e não guardam nada fora dela. Para remover um, tire os passos e a dependência dele. As linhas que já estão no seu log continuam lá.

## Em qualquer um dos três

1. Remova dos seus flows os passos do conector, e o elemento global dele.
2. Remova o `xmlns` e o par dele em `xsi:schemaLocation`.
3. Remova a dependência do `pom.xml`. Com o último, remova também o `<repository>` dos snapshots.
4. Remova as propriedades dele. `tenavu.environment.name` fica enquanto um dos conectores estiver lá.

O correlation ID do Mule não vem dos conectores, então ele continua.

## tenavu-errors

- Coloque o seu próprio error handler no lugar do global, e o seu próprio `<http:error-response>` em cada listener. Sem eles, o cliente recebe o texto de erro do Mule, que pode ter um endereço interno.
- Remova o `tenavu/errors.yaml`.
- Se o tenavu-logger ficar, [registre o erro no seu próprio handler](../logger/install.md#5-escreva-os-erros). Guarde o status da resposta na variável `httpStatus`, para [o fim do flow](../logger/operations.md#como-um-fim-e-decidido) dizer o certo.
- Avise os seus clientes antes: o corpo dos erros muda, e alguns status também.

## tenavu-logger

- Remova o scope `log-request` e mantenha a chamada que está dentro dele.
- Remova o `TenavuLogger::` dos headers das suas chamadas. A próxima aplicação deixa de receber o número do pedido.
- Remova o `tenavu/policy.yaml` e os loggers `tenavu.logger` do seu `log4j2.xml`.
- Se o tenavu-errors ficar, remova o `loggerWritesEvent="true"` e o passo que registra o erro. Com esse campo, [nenhum evento é escrito](../errors/with-logger.md#se-os-dois-nao-combinam).
- Mude as buscas e os alertas que leem os campos dele.

## tenavu-audit

- Nada mais registra quem fez o quê. Antes de remover, pergunte quem usa essas linhas.
- Remova o logger `tenavu.audit` do seu `log4j2.xml`, se você tem um.
