# Colocar na sua aplicação

A maior parte do trabalho é remover: os handlers que definem um status e os logs de erro que se repetem.

## 1. Adicione o conector

Coloque a dependência no `pom.xml`:

{{dep}}

Até a 1.0.0 sair, adicione isto dentro de `<repositories>` também:

{{repo}}

O elemento `<mule>` também precisa do namespace. Se você escreve o XML à mão, adicione-o, e acrescente o par ao `xsi:schemaLocation` que já está lá:

```text
xmlns:tenavu-errors="http://tenavu.com/schema/mule/tenavu-errors"

http://tenavu.com/schema/mule/tenavu-errors http://tenavu.com/schema/mule/tenavu-errors/current/mule-tenavu-errors.xsd
```

Defina `tenavu.environment.name` em um arquivo de propriedades que a aplicação carrega com `<configuration-properties>`. Depois configure o conector, junto dos seus outros elementos globais:

{{config}}

Sem `tenavu.environment.name` a aplicação não sobe, então defina em todos os ambientes. No CloudHub, defina no arquivo de propriedades desse ambiente ou [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). O conector não pede mais nada: publique a aplicação como você já faz, com o guia da MuleSoft, [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) ou [com o Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## 2. Use o conector no seu error handler

O `tenavu-errors:handle` acha a resposta para o erro. As três variáveis levam essa resposta até o listener:

{{handler}}

Uma aplicação só pode ter um `<configuration>`. Se a sua já tem, acrescente o atributo a ele. Com o tenavu-logger na aplicação, [o handler tem um passo a mais](with-logger.md).

## 3. Troque a resposta de erro de cada listener

Remova o `<http:error-response>` antigo e coloque este no lugar:

{{listener}}

> **Não pule este passo.** A aplicação sobe sem ele, mas o Mule passa a enviar o próprio texto de erro. No nosso teste, o cliente recebeu um 500 com o endereço de um sistema interno no texto.

## 4. Revise os handlers que você tem

Um flow com `<error-handler>` próprio não usa o padrão. Para cada handler, escolha um caminho:

| O seu handler | O que fazer |
|---|---|
| só define um status e um corpo | Apague. Se o status não é o padrão, crie uma linha na [sua tabela](your-own-errors.md) |
| só escreve um log | Apague. O conector já escreve um evento para cada falha |
| faz um trabalho de verdade para um tipo de erro | Mantenha, e termine o handler desse flow com o global |
| termina com um handler genérico `ANY` | Troque esse último pelo global |

Para usar o handler global no fim do handler de um flow, dê um nome ao `on-error-propagate` dele, fora do `<error-handler>`:

```xml
<on-error-propagate name="answer-any-error" logException="false">
  <!-- os mesmos passos de cima -->
</on-error-propagate>

<error-handler name="global-error-handler">
  <on-error ref="answer-any-error"/>
</error-handler>
```

Assim o flow trata o que é dele e deixa o resto:

```xml
<error-handler>
  <on-error-continue type="PAYMENT:OVER_LIMIT">
    <set-payload value="#[output application/json --- {status: 'REVIEW'}]"/>
  </on-error-continue>
  <on-error ref="answer-any-error"/>
</error-handler>
```

Se um dos seus handlers é um `on-error-propagate`, o listener continua lendo as três variáveis. Defina as três ali, ou o cliente recebe o 500 fixo do bloco do listener.

## 5. APIkit

Remova os handlers que o APIkit gerou no flow principal, ou termine cada um com `<on-error ref="answer-any-error"/>`. Coloque o bloco de cima no listener dele. Os erros do router, como `APIKIT:BAD_REQUEST` e `APIKIT:NOT_FOUND`, já estão na [tabela padrão](error-table.md).

## 6. Avise os seus clientes

O corpo dos seus erros muda, e alguns status também. O mais comum é um 500 que vira 502, 503 ou 504 quando quem falhou foi outro sistema.
