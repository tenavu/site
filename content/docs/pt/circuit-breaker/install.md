# Colocar na sua aplicação

Ponha a chamada dentro de um scope, e diga quais erros significam que o outro sistema está falhando.

## 1. Adicione a dependência

{{dep}}

O elemento `<mule>` também precisa do namespace. Se você escreve o XML à mão, adicione-o, e adicione o par ao `xsi:schemaLocation` que já está lá:

```text
xmlns:tenavu-circuit-breaker="http://tenavu.com/schema/mule/tenavu-circuit-breaker"

http://tenavu.com/schema/mule/tenavu-circuit-breaker http://tenavu.com/schema/mule/tenavu-circuit-breaker/current/mule-tenavu-circuit-breaker.xsd
```

## 2. Ponha a chamada dentro do scope

Esta é a chamada ao processador do cartão no exemplo:

{{execute}}

| Campo | O que colocar |
|---|---|
| `circuitBreakerKey` | Um nome para o sistema que você chama. Chamadas com a mesma chave dividem um circuito |
| `failureErrorTypes` | Os tipos de erro que significam que o sistema está falhando, separados por vírgulas |

Os outros campos têm valores padrão. O exemplo os põe em propriedades, para que cada ambiente tenha os seus: [Escolher os números](numbers.md).

> **Não deixe `failureErrorTypes` vazio.** Sem nenhum tipo de erro, nenhuma chamada conta como falha, e o circuito nunca abre.

Só os erros da lista contam. No exemplo, um cartão recusado também é um erro (`PAYMENT:DECLINED`), mas não está na lista: o processador do cartão respondeu, então não está falhando.

O scope não precisa de elemento global. O exemplo tem um, `tenavu-circuit-breaker:config`, sem campos; uma aplicação sem ele funciona igual.

## 3. Faça o deploy

O conector não pede mais nada. Faça o deploy da aplicação como você já faz, com o guia da MuleSoft, [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) ou [com o Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2), no Mule 4.9.1 ou mais novo.

O estado de cada circuito fica no Object Store persistente do runtime. No CloudHub 2.0, as réplicas de uma aplicação só o dividem com o Object Store v2 ou em Runtime Cluster Mode. [O que isso quer dizer](limits.md#entre-replicas).

## Depois

Com o circuito aberto, o seu flow recebe o erro `TENAVU-CIRCUIT-BREAKER:OPEN`. [Dê ao cliente uma resposta para ele](when-open.md).
