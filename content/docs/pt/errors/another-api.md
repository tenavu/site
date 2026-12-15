# Repassar o erro de outra API

Você só precisa desta página quando uma das suas APIs Mule chama outra. A API de pagamentos do [exemplo](first-application.md) não chama outra API sua, então ela não tem isto. O código aqui é das três APIs do [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers), em que uma API Experience chama uma API Process.

## O problema que isto resolve

Um cliente pede para cancelar um pedido que já foi enviado. A API Process sabe por que não dá, e responde:

```json
{
  "type": "urn:tenavu:problem:order-already-shipped",
  "title": "Order already shipped",
  "status": 409,
  "detail": "The order has left the warehouse and cannot be cancelled.",
  "code": "ORD-409",
  "origin": "orders-prc-api",
  "correlationId": "run-trust"
}
```

Mas o cliente chamou a API Experience. Por padrão, ela não repassa um texto que não escreveu, e o cliente recebe a resposta geral de um 409:

```json
{
  "type": "urn:tenavu:problem:conflict",
  "title": "Conflict",
  "status": 409,
  "detail": "The request was not completed: the status and the title say why.",
  "correlationId": "run-trust",
  "origin": "orders-exp-api"
}
```

O motivo se perdeu. Quando as duas APIs são suas, você pode deixar ele passar.

## Deixe passar

Adicione uma propriedade à API que **faz** a chamada, aqui a `orders-exp-api`. Nada muda nos flows dela, nem na outra API:

{{trust}}

O valor é o começo do `type` na resposta da outra API. Compare com o primeiro JSON acima: o `type` começa com `urn:tenavu:problem:`. É o que o tenavu-errors escreve quando você não muda nada.

Agora o cliente da API Experience recebe o motivo verdadeiro:

```json
{
  "type": "urn:tenavu:problem:order-already-shipped",
  "title": "Order already shipped",
  "status": 409,
  "detail": "The order has left the warehouse and cannot be cancelled.",
  "correlationId": "run-trust",
  "origin": "orders-prc-api",
  "code": "ORD-409"
}
```

O `origin` diz qual aplicação achou o problema.

Com três APIs em sequência, cada uma que chama outra precisa da propriedade. No CloudHub ela pode ficar no arquivo de propriedades ou na [aba Properties](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props).

## Use um começo só seu

`urn:tenavu:problem:` é igual para toda empresa que usa este conector. Se a sua API também chama a API de um parceiro, use um começo que seja só seu, para o texto do parceiro nunca subir por engano. São duas propriedades.

Na API que **responde**, mude o começo dos problemas dela:

```properties
tenavu.errors.type_base=https://errors.acme.com/
```

Na API que **chama**, aceite esse começo:

```properties
tenavu.errors.trusted_type_bases=https://errors.acme.com/
```

O endereço não precisa existir: ele é só um nome. Precisa terminar em `/` ou `:`. Para aceitar mais de um, separe com vírgulas. Nunca use um valor como `https:`, que aceita o texto de qualquer sistema.

## O que sobe e o que não sobe

| O que aconteceu | O que o cliente recebe |
|---|---|
| As duas APIs respondem com o mesmo status, como o 409 acima | a resposta inteira de baixo |
| O status muda, como um 500 que vira 502 | a sua própria resposta, com o `code` e o `origin` de baixo |
| A API de baixo respondeu 401, 403 ou 407 | nada dela |
| O `type` dela não começa com um valor que você aceita | nada dela |

O `correlationId` é sempre o da sua aplicação. O corpo é lido até 1 MiB.
