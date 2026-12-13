# A primeira linha de auditoria

Você vai rodar uma API de pagamentos, enviar um cartão que será recusado e ler quem pediu. Aqui ela roda na sua máquina. [Ler no CloudHub](cloudhub.md) faz o mesmo lá.

## Rode

Você precisa do Git e do Anypoint Studio, com o Mule 4.9 ou mais novo e o Java 17.

1. Baixe o exemplo: `git clone https://github.com/tenavu/tenavu-examples`
2. No Studio, use *File > Import > Anypoint Studio > Anypoint Studio project from File System* e escolha a pasta.
3. Rode o projeto. Ele está pronto quando o console diz `DEPLOYED`.

## Envie um pagamento que será recusado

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

## Leia a linha

Procure `"otel.event.name":"tenavu.audit"` no console. No log ela é uma linha só. Aqui está aberta para você ler. Esta é do CloudHub, então o nome da aplicação é o que ela tem lá:

{{line}}

## De onde ela veio

Este passo escreveu a linha, no error handler da chamada ao processador do cartão:

{{denied}}

| Na linha | De onde vem |
|---|---|
| `tenavu.audit.client.id` | do cabeçalho `client_id` da sua chamada, guardado no começo do flow |
| `tenavu.audit.action`, `tenavu.audit.resource.type`, `tenavu.outcome` | do que você escreveu no passo |
| `tenavu.audit.resource.id` | do `orderId` do pagamento |
| `tenavu.correlation_id` | do Mule. O cliente tem o mesmo na resposta |

## Veja o outro resultado

Envie outro pagamento com um `orderId` novo e sem `simulate`. O cartão é aprovado, e agora há duas linhas de auditoria: uma da autorização e uma da liquidação, que roda depois, em outro flow. As duas têm `my-client`.

## Próximo passo

- [Colocar na sua aplicação](install.md)
- [Registrar os três resultados](three-outcomes.md)
- [Dizer quem fez](who-did-it.md)
