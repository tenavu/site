# Publicar no CloudHub 2.0

Os conectores vão dentro do jar da sua aplicação. Não há nada para instalar no CloudHub, nem conector para publicar no seu Exchange. O que muda em relação à sua máquina é de onde vêm as propriedades e onde você lê o log.

## 1. Dê a cada ambiente as suas propriedades

O exemplo tem um arquivo de propriedades para cada ambiente, e o `mule.env` escolhe qual usar:

{{env}}

Este é o do CloudHub. Copie para cada ambiente que você tem:

{{env-dev}}

Sem `tenavu.environment.name` a aplicação não sobe. Mantenha essa propriedade em todos os arquivos.

## 2. Publique

Os conectores não pedem nada de especial aqui. Publique como qualquer aplicação Mule, com o guia da MuleSoft:

- no Runtime Manager: [Deploying Apps to Shared Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space)
- com o Maven: [Deploy Applications to CloudHub 2.0](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2)

Para o exemplo, os valores são estes:

| Configuração | Valor |
|---|---|
| Arquivo | `target/payments-app-1.0.0-SNAPSHOT-mule-application.jar`, gerado por `mvn clean package` |
| Runtime | 4.9 ou mais novo |
| Java | 17 |
| Propriedade | `mule.env` = `dev` |

Um segredo, como o `tenavu.policy.hash_key` do logger, vai só no Runtime Manager, como [propriedade protegida](https://docs.mulesoft.com/cloudhub-2/ch2-protect-app-props).

## 3. Chame

Use o endereço que o Runtime Manager mostra para a aplicação, no lugar de `http://localhost:8081`:

```bash
curl -i https://<sua aplicação>/api/payments \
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

A resposta é [o mesmo 402](first-application.md#recuse-um-cartao) da sua máquina, menos o `origin`: agora ele é o nome que você deu à aplicação no CloudHub, como `tenavu-payments-app`.

> **O exemplo não tem autenticação.** O endereço dele no CloudHub é público: envie só dados de teste e apague a aplicação quando terminar.

## 4. Ache o erro no log

Abra os [logs da aplicação no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs) e procure o `correlationId` da resposta. Cada evento é uma linha de JSON. Você não precisa adicionar nenhum appender.

Os eventos também podem ir para a ferramenta de log da sua empresa: [Levar os eventos a outra ferramenta](../logger/send-the-events.md).

## O que é diferente da sua máquina

- Um `POST` sem corpo e sem `Content-Length` recebe 411 do próprio CloudHub, antes de chegar à sua aplicação. Essa resposta não é do tenavu-errors.
- Siga uma chamada pelo `correlationId`. Ele existe em qualquer plano. Os traces são [outro recurso da MuleSoft](../logger/send-the-events.md#e-os-traces).
- O `origin` de uma resposta e o `service.name` de um evento são o nome da aplicação no CloudHub.
- Com 0.1 vCore, espere um pouco depois de enviar `"simulate": "timeout"`. O processador simulado leva 5 segundos para responder e segura a réplica enquanto isso, então a próxima chamada também pode receber 504.
- No nosso teste, cada API chamou a seguinte pelo endereço público, com `HTTPS` e a porta 443. Em um private space a aplicação também tem um [endpoint interno](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths), que não testamos.

## O que foi testado lá

No CloudHub 2.0, com Mule 4.9.17 e Java 17:

- **O exemplo**, em 13 de dezembro de 2026, publicado com o Maven, em uma réplica de 0.1 vCore. O cartão recusado, o tempo esgotado, a falha do processador e o valor acima do limite deram as respostas de [O primeiro erro tratado](first-application.md#tente-outras-falhas). O log não tinha nenhum número de cartão.
- **As três aplicações** do [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers), em 10 de dezembro de 2026. Os 12 cenários deram as mesmas respostas do Mule Community Edition.
