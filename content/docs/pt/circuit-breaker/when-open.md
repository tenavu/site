# Responder com o circuito aberto

Enquanto o circuito está aberto, o scope não roda o que está dentro dele. O seu flow recebe o erro `TENAVU-CIRCUIT-BREAKER:OPEN` na hora, e trata como qualquer outro erro.

## Com o tenavu-errors

Dê ao erro uma linha em `tenavu/errors.yaml`. Esta é a linha do exemplo:

{{row}}

O cliente recebe esta resposta, com o ID da chamada:

{{answer}}

503 diz que o serviço não está disponível agora e pode ser tentado de novo depois. Gravada no teste MUnit do exemplo, no Mule Community Edition 4.9.1.

Sem a linha, o cliente recebe a resposta padrão do tenavu-errors, um 500. [Como uma linha funciona](../errors/your-own-errors.md).

## Sem o tenavu-errors

Pegue o tipo `TENAVU-CIRCUIT-BREAKER:OPEN` no seu error handler, e responda como você faz com os seus outros erros.

## No log

Com o [tenavu-logger](../logger/index.md), o evento da chamada diz por que ela falhou. Ele não tem status HTTP, porque a chamada não foi feita:

{{event}}

## Quando ele fecha de novo

Depois de `resetTimeout`, a próxima chamada passa como teste. Se ela funciona, o circuito fecha. Se falha com um erro da lista, o circuito abre de novo na hora, por mais um `resetTimeout`. [Escolher os números](numbers.md) diz como mudar cada um.

O exemplo tem um teste que faz tudo isso: cinco chamadas que falham, depois uma chamada que recebe o 503 sem chegar ao processador do cartão, depois uma chamada boa que fecha o circuito. [Veja o teste](https://github.com/tenavu/tenavu-examples/blob/main/src/test/munit/payments-test-suite.xml).
