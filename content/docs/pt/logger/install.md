# Colocar na sua aplicação

São três lugares para mudar e, depois, um passo em cada ponto que importa para você.

## 1. Adicione a dependência

{{dep}}

Até a 1.0.0 sair, adicione isto dentro de `<repositories>` também:

{{repo}}

O elemento `<mule>` também precisa do namespace. Se você escreve o XML à mão, adicione-o, e acrescente o par ao `xsi:schemaLocation` que já está lá:

```text
xmlns:tenavu-logger="http://tenavu.com/schema/mule/tenavu-logger"

http://tenavu.com/schema/mule/tenavu-logger http://tenavu.com/schema/mule/tenavu-logger/current/mule-tenavu-logger.xsd
```

## 2. Configure o conector

Uma vez, junto dos seus outros elementos globais:

{{config-small}}

Uma aplicação só pode ter uma configuração destas. O exemplo preenche mais campos, todos com propriedades:

{{config}}

## 3. Diga qual é o ambiente

No arquivo de propriedades de cada ambiente:

{{env-local}}

Cada evento diz o ambiente dele. Assim você separa `dev` de `prod` em uma ferramenta que recebe os dois.

> **Não esqueça este passo.** Sem ele a aplicação não sobe.

No CloudHub, defina no arquivo de propriedades desse ambiente ou [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). O conector não pede mais nada: publique a aplicação como você já faz, com o guia da MuleSoft, [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) ou [com o Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## 4. Escreva o primeiro evento

No começo do flow que recebe a chamada. Com APIkit, como no exemplo, é o flow do endpoint. Nesse caso, ligue também os [eventos automáticos](automatic-events.md): sem eles, o flow principal não tem o tempo, o resumo nem a chave deste começo.

{{start}}

| Campo | O que colocar |
|---|---|
| `tracePoint` | `server.start` para uma chamada que chega. [Os outros](the-event.md#pontos-do-flow) |
| `message` | O que aconteceu, com as suas palavras. É o único campo obrigatório |
| `businessKey` | O número do pedido, do pagamento ou do cadastro. [Para que serve](find-a-call.md#informe-a-chave-uma-vez) |
| `content` | O que você quer ver dos dados. Ele é mascarado antes de ser escrito |

Não mexa nos campos da aba *Advanced*: eles leem a mensagem sozinhos.

## 5. Escreva os erros

Com o [tenavu-errors](../errors/with-logger.md) na aplicação, o mesmo error handler responde ao cliente e registra o erro. Sem ele, adicione um passo ao seu handler. Este trecho não está no exemplo:

```xml
<on-error-propagate>
  <tenavu-logger:log tracePoint="error" level="ERROR" message="Order failed"/>
</on-error-propagate>
```

O tipo do erro, a mensagem dele e a linha do flow são preenchidos para você. Em um erro de banco ou em um SOAP fault a mensagem fica de fora, porque ela pode repetir os seus dados.

## E os loggers que eu já tenho?

Eles continuam funcionando e escrevem no mesmo log. Troque cada um quando mexer no flow. Um `logger` comum não é mascarado, então comece pelos que escrevem um payload.
