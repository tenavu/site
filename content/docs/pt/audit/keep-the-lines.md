# Guardar as linhas

O conector escreve no log, e o log não é um arquivo. O CloudHub guarda 100 MB ou 30 dias, o que vier primeiro.

## Primeiro, pergunte à sua empresa

Quanto tempo a auditoria precisa ficar, quem pode ler e para onde ela vai é uma decisão da sua empresa, não do conector. Pergunte antes de escolher a ferramenta.

## Depois escolha o caminho

As linhas de auditoria saem pelos mesmos caminhos dos eventos do logger: [Levar os eventos a outra ferramenta](../logger/send-the-events.md) tem cada um, com o plano necessário e o guia da MuleSoft.

Para levar só a auditoria, use o nome do logger dela, `tenavu.audit`. No [guia de Log4j da MuleSoft](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system), esta é a parte que escolhe o que vai para o seu appender:

```xml
<AsyncLogger name="tenavu.audit" level="INFO">
  <AppenderRef ref="YourAppender"/>
</AsyncLogger>
```

As linhas também continuam indo para o log normal, com todo o resto.

Não coloque `additivity="false"` nele. No nosso teste no CloudHub, com o logger do tenavu-logger, isso tirou todos os eventos do Runtime Manager.

## O que o conector não pode prometer

Ele entrega a linha ao log do Mule e segue. Ele não sabe se a linha chegou: uma fila cheia no Log4j, ou uma ferramenta fora do ar, pode perder a linha sem nenhum erro no seu flow.

Se a sua empresa não pode perder nenhuma linha, grave o registro também em um banco de dados, no mesmo flow.

## O que foi testado

Em 13 de dezembro de 2026, no CloudHub 2.0 com Mule 4.13.2, as linhas de uma chamada foram para outra aplicação nossa, e a linha de auditoria estava entre elas. Nenhuma ferramenta comercial de log foi testada.
