# Registrar sem mudar os flows

Duas propriedades escrevem o começo e o fim de cada flow, e cada chamada a outro sistema. O exemplo usa as duas:

{{trace}}

A última linha dá nome a um sistema: `trace.peers.` e o nome da configuração que o chama.

## O que você recebe

- **Para cada chamada ou mensagem que chega:** o começo, e o fim com o status, o tempo e [o resumo](the-event.md#o-resumo).
- **Para cada chamada que você faz:** os dois eventos do [scope](outbound-calls.md), em HTTP, SOAP, bancos de dados, JMS, VM, Anypoint MQ, arquivos e SFTP.

## Ele não escreve duas vezes

Se o seu flow registra o próprio começo, o automático não aparece. O mesmo vale para o fim, e para uma chamada que já está dentro de `log-request`. Então escreva à mão só o que você quer acrescentar, como um começo com a chave de negócio, e deixe o resto.

## Deixe algo de fora

Estas duas não estão no exemplo:

```yaml
tenavu:
  # Flows sem começo e fim automáticos, como um health check. As chamadas deles ainda são escritas.
  trace.flows.exclude: "health-flow,ping-flow"
  # Só estes conectores.
  trace.calls.connectors: "http,db"
```

## Confira se está ligado

Quando a aplicação começa, o log tem uma linha que inicia com `tenavu-logger: automatic events are on`. Se ela não está lá, nada automático é escrito.

## O que eles não têm

- Nenhum `trace_id`. Só os eventos que você escreve têm.
- Nenhum payload e nenhum cabeçalho, a não ser em [uma sessão de debug](debug-one-request.md).
- Nenhum nome de evento, etapa do negócio ou campo seu.
- Um flow que outro flow chama com `flow-ref` não escreve nada próprio.
