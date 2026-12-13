# Dizer quem fez

O "quem" é a aplicação cliente que chamou a sua API. Também pode ser uma pessoa, quando você sabe quem é.

## De onde vem o cliente

Se você não preenche nada, o conector lê o cabeçalho `client_id` da chamada. Se esse cabeçalho não existe, a linha diz `anonymous`.

> **O cabeçalho é só o que o cliente disse.** O conector não confere. Quem confere é a política Client ID Enforcement, no API Manager: [veja na MuleSoft](https://docs.mulesoft.com/gateway/latest/policies-included-client-id-enforcement).

Com a política ligada, uma chamada com um ID errado nem chega ao seu flow. Por isso ela não tem linha de auditoria aqui.

## Guarde no começo

Guarde o cliente em uma variável, logo depois do listener:

{{keep}}

Depois passe em cada passo, com `clientId="#[vars.clientId]"`. Depois de uma chamada a outro sistema, os atributos da mensagem são os da resposta dele. Sem a variável, a linha poderia dizer `anonymous`, ou o nome de outro.

Há outro jeito: dê um `target` à chamada. Aí a resposta dela vai para uma variável, e os atributos continuam sendo os da chamada que chegou.

## Quando a ação termina em outro flow

Uma mensagem em uma fila não leva o cabeçalho junto. O exemplo envia o cliente nas propriedades da mensagem:

{{queue-send}}

E lê do outro lado:

{{queue-read}}

Assim a liquidação, que roda depois que o cliente já recebeu a resposta, ainda diz quem pediu o pagamento.

## Quando não há cliente

Um flow que começa com um scheduler não tem quem chame. Dê um nome seu, como `clientId="nightly-batch"`, para a linha não dizer `anonymous`. Isso não está no exemplo.

## A pessoa

Use `userId` para o usuário final. É um dado pessoal, então ele sai como `[REDACTED]` até você permitir:

```xml
<tenavu-audit:config name="Tenavu_Audit_Config" releaseUserId="true"/>
```

Decida isso com quem cuida de dados pessoais na sua empresa. O exemplo lê o valor de uma propriedade, então cada ambiente pode ser diferente:

{{config}}

{{released}}

Em uma API de verdade, pegue o usuário de um token que já foi conferido, e não de um cabeçalho. Um e-mail passa quando você permite. Uma senha, um token ou um número de cartão nunca passam.
