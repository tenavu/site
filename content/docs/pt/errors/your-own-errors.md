# Criar os seus erros

Os seus erros ficam em um arquivo YAML da aplicação:

```text
src/main/resources/tenavu/errors.yaml
```

O arquivo é opcional. Sem ele, quem responde é a [tabela padrão](error-table.md). O caminho precisa ser exatamente este: um arquivo com outro nome ou em outra pasta não é lido, e nada avisa você.

## Dê um status e um código a um erro

Levante um erro com um tipo seu. Este é o limite do [exemplo](first-application.md):

{{over-limit}}

Depois crie uma linha para esse tipo:

{{over-limit-row}}

O cliente recebe 422 com esse título e esse código. A `description` do seu `raise-error` vira o `detail`, então escreva pensando no cliente.

O erro de um conector também pode ganhar um nome seu, com um `error-mapping`. Aqui, um 403 do processador do cartão vira `PAYMENT:DECLINED`:

{{mapping}}

> **Sem a linha, o seu erro é um 500.** O conector não tem como saber o que `PAYMENT:OVER_LIMIT` significa. O cliente recebe `Internal error`, ainda com a sua descrição no `detail`.

## Mude uma resposta padrão

Uma linha também pode ser um tipo do Mule ou de um conector, um status que outro sistema respondeu, ou `ANY` para todo o resto:

```yaml
tenavu_errors: 1
rows:
  "*:TIMEOUT":
    status: 503
    slug: payments-slow
    code: PAY-SLOW
  409:
    status: 409
    slug: already-changed
    title: The payment has changed
  ANY:
    status: 500
    slug: unexpected
    title: Unexpected error
```

- Coloque aspas em uma chave que começa com `*`. Sem elas o YAML não é válido, e a aplicação não sobe.
- O `ANY` não troca os padrões. Um tempo esgotado continua sendo 504 até você mudar o timeout.
- Um slug padrão, como `not-found`, mantém o status e o título dele. Para mudar os dois, use um slug seu.

Todos os campos e regras estão na [tabela de erros](error-table.md).

## Compartilhe as linhas da sua empresa

As linhas comuns ficam em um arquivo próprio, e cada aplicação diz o nome dele em `extends`:

```yaml
tenavu_errors: 1
extends: [acme-errors]
rows:
  PAYMENT:OVER_LIMIT:
    status: 422
    slug: payment-over-limit
```

Esse nome é o arquivo `tenavu/errors/acme-errors.yaml`. No exemplo ele fica no projeto, para você poder ler:

{{company}}

Uma empresa de verdade publica o arquivo uma vez, em um jar com o mesmo caminho, e cada aplicação depende desse jar.

As linhas da aplicação vencem. Se o arquivo não está lá, a aplicação não sobe, e a mensagem diz qual arquivo falta.

## Diga qual campo está errado

Defina `tenavuErrorList` antes de levantar o erro, como faz [o limite acima](#de-um-status-e-um-codigo-a-um-erro), e a resposta ganha uma lista `errors`:

```json
"errors": [
  { "detail": "must be at most 1000", "pointer": "/amount" }
]
```

Cada item precisa de um texto em `detail` e pode ter um texto em `pointer`, `parameter` ou `header`. O resto fica de fora. Esses textos vão para o cliente como você escreveu e **não** são mascarados.
