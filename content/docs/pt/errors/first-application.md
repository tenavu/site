# O primeiro erro tratado

Você vai rodar o [tenavu-examples](https://github.com/tenavu/tenavu-examples), uma API de pagamentos, e acompanhar um cartão recusado. Você precisa do Mule 4.9 ou mais novo e do Java 17.

## Rode

```bash
git clone https://github.com/tenavu/tenavu-examples.git
```

**No Anypoint Studio:** *File > Import > Anypoint Studio > Anypoint Studio project from File System*, escolha a pasta `tenavu-examples` e depois *Run As > Mule Application*.

**No Anypoint Code Builder:** *File > Open Folder*, escolha `tenavu-examples` e depois *Run and Debug*.

**No CloudHub:** siga [Publicar no CloudHub 2.0](cloudhub.md) e use o endereço da sua aplicação nas chamadas abaixo.

O processador do cartão é simulado dentro da aplicação, então não há mais nada para instalar.

## Recuse um cartão

```bash
curl -i http://localhost:8081/api/payments \
  -H 'X-Correlation-ID: run-declined' \
  -H 'Content-Type: application/json' \
  -H 'client_id: my-client' \
  -d '{
    "orderId": "O-1", "amount": 25.5, "currency": "GBP",
    "simulate": "declined",
    "card": {"number": "4111111111111111", "expiry": "12/30",
             "cvv": "987", "holderName": "Jane Example"}
  }'
```

```http
HTTP/1.1 402 Payment Required
Content-Type: application/problem+json; charset=UTF-8

{
  "type": "urn:tenavu:problem:payment-declined",
  "title": "Payment declined",
  "status": 402,
  "detail": "The card processor declined the payment.",
  "correlationId": "run-declined",
  "code": "PAY-402",
  "origin": "payments-app"
}
```

## Veja de onde veio a resposta

**1. O flow dá um nome à recusa.** O processador do cartão respondeu 403. O `error-mapping` transforma isso em um erro desta aplicação:

{{mapping}}

**2. O error handler chama o conector.** O `tenavu-errors:handle` recebe o erro e devolve o status, o corpo e os cabeçalhos:

{{handler-logger}}

**3. A sua tabela tem a resposta.** O status, o título, o detalhe e o código estão na linha de `PAYMENT:DECLINED`:

{{your-table}}

**4. O listener envia.** Este bloco lê as três variáveis que o handler deixou:

{{listener}}

## Veja o log

Procure `run-declined` no console do Studio, ou nos logs da aplicação no Runtime Manager. Entre as linhas do pagamento há um evento de erro. Aqui ele tem quebras de linha, e alguns campos ficaram de fora:

```json
{
  "severity_text": "WARN",
  "body": "Error handled",
  "service.name": "payments-app",
  "tenavu.correlation_id": "run-declined",
  "tenavu.business.key": "O-1",
  "tenavu.trace_point": "error",
  "error.type": "PAYMENT:DECLINED",
  "exception.message": "HTTP POST on resource 'http://[REDACTED]:8082/processor/authorise' failed: forbidden (403).",
  "tenavu.problem.type": "urn:tenavu:problem:payment-declined",
  "tenavu.problem.code": "PAY-402",
  "http.response.status_code": 402,
  "tenavu.upstream.body": "{\"status\":\"DECLINED\"}"
}
```

O cliente tem o `correlationId`, e você procura por ele no log.

## Tente outras falhas

Mude o `simulate` e use um `orderId` novo a cada vez:

| Envie | Você recebe | De onde vem a resposta |
|---|---|---|
| `"simulate": "timeout"` | 504 `ACME-504` | da tabela da empresa |
| `"simulate": "error"` | 502 | da tabela do conector |
| `"amount": 5000`, sem `simulate` | 422 `PAY-422` | do `errors.yaml` |
| um corpo sem `orderId` | 400 | da tabela do conector: é um erro do APIkit |

## Os arquivos

Estes são os arquivos do exemplo que participam de um erro.

{{sample}}

## Sem o Studio e sem conta na Anypoint

O exemplo também roda no Mule Community Edition, com Docker. Você precisa do Maven 3.9:

```bash
mvn clean package
docker compose -f .docker/compose.yaml up --build
```

## Próximo passo

Quer ver isso na nuvem? [Publique no CloudHub](cloudhub.md). Já tem uma API? [Coloque nela](existing-application.md). Para mudar a resposta de uma falha, [crie os seus erros](your-own-errors.md).
