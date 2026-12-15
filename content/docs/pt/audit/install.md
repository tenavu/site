# Colocar na sua aplicação

São três lugares para mudar e, depois, um passo onde cada ação termina.

## 1. Adicione a dependência

{{dep}}

Até a 1.0.0 sair, adicione isto dentro de `<repositories>` também:

{{repo}}

O elemento `<mule>` também precisa do namespace. Se você escreve o XML à mão, adicione-o, e acrescente o par ao `xsi:schemaLocation` que já está lá:

```text
xmlns:tenavu-audit="http://tenavu.com/schema/mule/tenavu-audit"

http://tenavu.com/schema/mule/tenavu-audit http://tenavu.com/schema/mule/tenavu-audit/current/mule-tenavu-audit.xsd
```

## 2. Configure o conector

Uma vez, junto dos seus outros elementos globais:

{{config-small}}

## 3. Diga qual é o ambiente

No arquivo de propriedades de cada ambiente:

{{env-local}}

O tenavu-logger e o tenavu-errors leem a mesma propriedade, então você define uma vez só.

> **Não esqueça este passo.** Sem ele a aplicação não sobe.

No CloudHub, defina no arquivo de propriedades desse ambiente ou [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). O conector não pede mais nada: publique a aplicação como você já faz, com o guia da MuleSoft, [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) ou [com o Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## 4. Guarde quem pediu

No começo do flow, logo depois do listener:

{{keep-client}}

Depois de uma chamada a outro sistema, os cabeçalhos podem ser de outra resposta. [Por que isso importa](who-did-it.md#guarde-no-comeco).

## 5. Registre a ação

Logo depois que a ação foi feita:

{{success}}

| Campo | O que colocar |
|---|---|
| `action` | O que foi feito, como `authorise` ou `cancel` |
| `resourceType` | O tipo do registro, como `payment` |
| `outcome` | `success`, `failure` ou `denied` |
| `resourceId` | O número do registro |
| `businessKey` | O pedido a que tudo o mais se refere. Muitas vezes é o mesmo número |
| `clientId` | A variável do passo 4 |

Os três primeiros são obrigatórios. O passo não devolve nada, e o seu payload continua como estava.

Este só registra o que deu certo. [Registrar os três resultados](three-outcomes.md) mostra o resto.
