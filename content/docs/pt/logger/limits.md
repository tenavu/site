# Limites

## O que ele não faz

- Não guarda, envia nem desenha nada. Ele escreve no log da sua aplicação, e [a sua configuração de log](send-the-events.md) decide para onde isso vai.
- Não muda uma chamada: a [chave de negócio](find-a-call.md#informe-a-chave-uma-vez) só vai para a próxima aplicação se você adicionar o cabeçalho.
- Não mascara o `logger` normal do Mule, nem o log de outros conectores.

## O que a máscara pode perder

- um segredo com um nome que não está na lista, como `newPassword` ou `authToken`
- um texto livre com um dado pessoal sem formato conhecido
- um número de cartão ao lado de outros dígitos, ou dividido de um jeito incomum
- um parâmetro da query string, em `DEBUG`, com um nome que só a sua política esconde
- a mensagem de um erro que você copiou para outro, com `raise-error`
- a mensagem de um erro de arquivo, quando ela diz o caminho
- o correlation ID, que nunca é mascarado. Não aceite dado pessoal nele

Ela também pode esconder demais: uma data depois de um `+` pode parecer um telefone.

## Tamanhos

- Um evento tem no máximo 7168 bytes. [O que sai primeiro](the-event.md#tamanho).
- Um conteúdo ou payload acima de 1 MiB não é lido, e o evento diz `[REDACTED]`.
- XML e CSV não são lidos como `content`. Eles viram `[REDACTED]`.
- Um stream que só pode ser lido uma vez não é lido, para o seu flow ainda poder ler.

## Eventos automáticos

- Eles não têm `trace_id`.
- Um `log` dentro de um bloco `async` que termina depois do flow pode escrever um segundo fim.
- Eles usam um caminho do Mule que a MuleSoft não documenta, então uma versão nova do Mule pode parar esses eventos sem nenhum erro. [Como conferir](automatic-events.md#confira-se-esta-ligado).

## Memória

O conector lembra de até 10.000 chamadas ao mesmo tempo, para o tempo e a chave de negócio delas. Acima disso, as que estão há mais tempo sem uso perdem esses dois campos.

## O que foi testado

- **No CloudHub 2.0, com Mule 4.9.17, 4.9.24 e 4.13.2**, todos com Java 17: o exemplo e os eventos dele, lidos no log da aplicação.
- **O nível de um logger**, mudado no Runtime Manager, com 4.9.24 e duas réplicas.
- **No CloudHub 2.0, com Mule 4.13.2, em 13 de dezembro de 2026:** a exportação por OpenTelemetry e um appender HTTP enviaram os eventos de uma chamada que falhou para outra aplicação nossa. Os eventos também estavam no log do CloudHub.

## O que não foi testado

- Uma ferramenta comercial de log, como o Splunk, no fim [do caminho](send-the-events.md).
- A [busca de logs do Anypoint Monitoring](send-the-events.md#no-anypoint-monitoring), e os traces.
- As buscas de [Achar uma chamada ou um pedido](find-a-call.md) na tela do Runtime Manager. Lemos o log pela API dele.
- O volume de uma aplicação real.
- Anypoint MQ, Kafka, AMQP, IBM MQ e batch com chave de negócio.
- Os eventos automáticos das chamadas ao Anypoint MQ e ao SFTP.
- Uma sessão de debug fora do Mule 4.9.0 e, no CloudHub, do 4.9.24.
- Uma aplicação dentro de um Mule domain.
- Uma execução no Anypoint Studio ou no Anypoint Code Builder: nenhuma está registrada.
- Versões do Mule fora destas: 4.9.0, 4.9.17, 4.9.24, 4.10.5, 4.11, 4.12.6 e 4.13.2.

## O que vale para todos os conectores

- [O tempo que eles somam a uma chamada](../connectors/time.md).
- [O que olhar quando falta alguma coisa](../connectors/index.md).
- [Como remover um](../connectors/remove.md).
