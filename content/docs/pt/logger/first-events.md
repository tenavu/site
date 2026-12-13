# Os primeiros eventos

Você vai rodar uma API de pagamentos, enviar um pagamento e ler o que ela escreveu. Aqui ela roda na sua máquina. [Ler no CloudHub](cloudhub.md) faz o mesmo lá.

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

## Leia o primeiro evento

Procure `run-declined` no console. A primeira linha é a chegada do pagamento. Este é o passo que a escreveu:

{{start}}

E este é o evento, com os campos principais. No log ele é uma linha só. Aqui está aberto para você ler. Ele é do CloudHub, onde a aplicação se chamava `tenavu-payments-app`:

{{event-start}}

Você escreveu a mensagem, a chave e o conteúdo. O conector acrescentou o resto. O número do cartão só tem os quatro últimos dígitos, e o `cvv` sumiu.

## Leia a história

Com o mesmo ID há mais linhas. Estas são as que importam, da execução no CloudHub:

{{story}}

A última tem um resumo da chamada inteira, com a parte que falhou. [O evento](the-event.md#o-resumo) explica.

## Próximo passo

- [Colocar na sua aplicação](install.md)
- [Ler no CloudHub](cloudhub.md)
- [Levar os eventos a outra ferramenta](send-the-events.md)
