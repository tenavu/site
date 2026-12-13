# Ler um composite do Salesforce

A API de pagamentos do exemplo não chama o Salesforce. Este código é baseado na `orders-sys-api`, do [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers).

O Salesforce responde 200 a uma chamada `/composite` mesmo quando algumas partes falharam. O Mule não levanta erro, e nenhum error handler roda. Leia a resposta depois da chamada:

```xml
<tenavu-errors:read-composite config-ref="Tenavu_Errors_Config" target="composite"/>
<choice>
  <when expression="#[vars.composite.outcome == 'partial']">
    <raise-error type="PAYMENT:PARTLY_SAVED" description="Some parts of the payment were not saved."/>
  </when>
</choice>
```

`Tenavu_Errors_Config` é [a sua configuração do conector](existing-application.md#1-adicione-o-conector). O seu elemento `<mule>` precisa do namespace:

```xml
xmlns:tenavu-errors="http://tenavu.com/schema/mule/tenavu-errors"
xsi:schemaLocation="http://tenavu.com/schema/mule/tenavu-errors
  http://tenavu.com/schema/mule/tenavu-errors/current/mule-tenavu-errors.xsd"
```

A operação não levanta erro por uma parte que falhou e não escreve log. O que fazer é decisão sua. `partial` quer dizer que pelo menos uma parte falhou, e é também o valor quando todas falharam.

Os campos do resultado estão em [Operações](operations.md#read-composite).

## Diga isso no log

Quando você não lança um erro, o flow termina bem e o log diz `success`. Com [os eventos automáticos](../logger/automatic-events.md) do tenavu-logger, coloque estes dois dentro do `when`, no lugar do `raise-error`, e o fim diz `partial`:

```xml
<set-variable variableName="tenavuOutcome" value="partial"/>
<set-variable variableName="tenavuFailedStatuses" value="#[vars.composite.failedStatuses]"/>
```

Se você mesmo escreve o `server.end`, informe `outcome="partial"` nele.

## Bom saber

- A resposta é o payload, por padrão. Se ela está dentro de outro objeto, passe essa parte: `response="#[payload.payload]"`.
- Uma parte não tem tipo de erro do Mule. Só valem para ela as linhas da sua tabela com um status na chave, ou `ANY`.
- A `message` do Salesforce não está no resultado. Ela continua no seu payload.
- Só `/composite` é lido. `graph`, `batch`, `sobjects` e `tree` não.
- A resposta inteira é lida para a memória.
- Isto foi testado com respostas inventadas, não com uma organização do Salesforce.
