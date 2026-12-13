# Importar o handler pronto

O jeito comum é [usar o conector no seu error handler](existing-application.md#2-use-o-conector-no-seu-error-handler), onde você e o seu time podem ver o que ele faz. O conector também traz esse handler pronto, e você pode importar no lugar do seu:

```xml
<import file="tenavu/errors.xml"/>
<configuration defaultErrorHandler-ref="tenavu-errors"/>
```

Com o tenavu-logger na aplicação, importe `tenavu/errors-with-logger.xml`. Nunca importe os dois: eles declaram os mesmos nomes.

O resto é igual: o seu `errors.yaml`, a propriedade e o bloco do listener.

## O que você está importando

{{shipped}}

O `tenavu/errors-with-logger.xml` faz o mesmo e depois chama o `tenavu-logger:log` uma vez para cada falha.

## Os nomes que ele declara

| Nome | O que é | Onde você usa |
|---|---|---|
| `tenavu-errors` | o error handler global | `defaultErrorHandler-ref` do `<configuration>` |
| `tenavu-errors-on-error` | um `on-error-propagate` | último item do `<error-handler>` de um flow, com `<on-error ref>` |
| `tenavu-errors-config` | a configuração | `config-ref` das [operações](operations.md) |

Ao importar, remova o seu `<tenavu-errors:config>` e o seu handler global.

## Se o arquivo importado não combina

| Você tem | O que acontece |
|---|---|
| o logger, e `tenavu/errors.xml` | A aplicação sobe. Um aviso diz para importar o outro arquivo |
| `tenavu/errors-with-logger.xml`, sem o logger | O build falha, ou a aplicação não sobe |
