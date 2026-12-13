# Levar os eventos a outra ferramenta

Comece pelo log do CloudHub. Os eventos já estão lá, sem nada para configurar, e para muitos times isso basta. [Ache uma chamada lá](cloudhub.md#ache-uma-chamada).

Você precisa desta página quando:

- precisa buscar em muitas aplicações ao mesmo tempo
- precisa guardar os eventos por mais tempo que o CloudHub: 100 MB ou 30 dias, o que vier primeiro
- a sua empresa já tem uma ferramenta de log, e tudo vai para lá

Todo evento é mascarado antes de sair do conector, então cada um destes caminhos recebe o evento mascarado.

## Escolha o caminho

| Você quer | Use | O seu plano | Na sua aplicação |
|---|---|---|---|
| uma busca para todas as aplicações, dentro da Anypoint | [Anypoint Monitoring](#no-anypoint-monitoring) | Advanced ou Titanium | Nada |
| os eventos no Splunk ou em outra ferramenta de log | [Um appender do Log4j](#na-sua-ferramenta-de-log) | Qualquer um | Um `log4j2.xml` e a biblioteca da ferramenta |
| os eventos em um collector OpenTelemetry | [Direct Telemetry Stream](#em-um-collector-opentelemetry) | Advanced ou Titanium | Nada, com Mule 4.11 ou mais novo |
| só alguns eventos, em uma fila, um arquivo ou uma API | [O seu flow](#a-partir-do-seu-flow) | Qualquer um | Uma operação |

## No Anypoint Monitoring

A [busca de logs do Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs) lê os logs de todas as suas aplicações. Assim, um só correlation ID pode achar os eventos de todas as aplicações por onde a chamada passou. [O que cada plano da MuleSoft inclui](https://docs.mulesoft.com/monitoring/).

Ainda não testamos os eventos lá.

## Na sua ferramenta de log

A MuleSoft tem um guia para isso, com o Splunk como exemplo: [Integrating with Your Logging System Using Log4j](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system). Siga esse guia. O conector escreve no log normal do Mule, então os eventos vão para o appender junto com o resto.

Antes, saiba quatro coisas. As três primeiras são regras da MuleSoft:

- **Um appender de console não basta.** O console vem desligado no CloudHub 2.0, então uma mudança feita só nele pode não aparecer no Runtime Manager. Use um appender que envia o log para a sua ferramenta.
- **O appender precisa ser assíncrono,** e um que escreve em arquivo é removido pela plataforma.
- **O suporte da MuleSoft não atende** uma configuração de log feita por você.
- **Mantenha o evento como JSON puro.** O padrão do exemplo da MuleSoft coloca a data e o nível antes da mensagem. Use só `%m%n` se a sua ferramenta precisa ler os campos. O conector não coloca nada no thread context do Log4j, então a linha tem cada campo uma vez só.

Não coloque `additivity="false"` em `tenavu.logger`. No nosso teste, isso tirou todos os eventos do Runtime Manager.

## Em um collector OpenTelemetry

> A MuleSoft só oferece isto nos planos Advanced e Titanium, a partir do Mule 4.11. O nome é Direct Telemetry Stream. Com ele ligado, recursos como o [Telemetry Exporter](https://docs.mulesoft.com/monitoring/telemetry-exporter) do Anypoint Monitoring não ficam disponíveis para essa aplicação. Decida junto com o time que cuida da sua plataforma.

É o caminho mais simples quando você já tem isso. O Mule envia o próprio log para um collector seu, e os eventos do conector vão junto: não há nada para adicionar à aplicação. A configuração é da MuleSoft, em [Direct Telemetry Stream from Mule Runtime](https://docs.mulesoft.com/mule-runtime/latest/otel-support#direct-telemetry-stream-from-mule-runtime). Estas são as propriedades dela para o log, com os valores do nosso teste. Você define [no Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props):

{{otel}}

Você vê os eventos na ferramenta que fica atrás do seu collector. Eles continuam também no Runtime Manager. O Mule só exporta de `INFO` para cima, a não ser que você mude `mule.openTelemetry.logging.exporter.level`: as linhas de [uma sessão de debug](debug-one-request.md) não vão para lá.

O collector recebe cada evento como texto. Esta parte da configuração dele transforma a linha em campos:

{{collector}}

Coloque o seu exporter no lugar de `<yours>`. Isso precisa da distribuição `contrib` do collector, que tem o processor `transform`.

## A partir do seu flow

O `log-json` escreve o evento e também coloca o JSON dele em uma variável. O exemplo usa quando um pagamento é liquidado:

{{log-json}}

Depois ele acrescenta o evento a um arquivo que outro sistema lê:

{{log-use}}

Uma fila ou uma chamada HTTP funciona do mesmo jeito: a variável é o conteúdo. Coloque dentro de um `try`, como faz o exemplo, para que um problema na cópia não derrube o pagamento.

Sempre informe um `target`. Sem ele, o evento toma o lugar do seu payload.

## E os traces?

Um trace é outra coisa. É o desenho de uma chamada, com o tempo de cada passo, e o Mule faz isso sem nenhum conector. No CloudHub 2.0 você liga no Runtime Manager, com [Enable Trace Data Collection](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space#enable-trace-data-collection), e vê no Anypoint Monitoring, em [Traces](https://docs.mulesoft.com/monitoring/traces).

A MuleSoft oferece isso nos planos Advanced e Titanium, nas nuvens dos Estados Unidos e da Europa, e guarda 10% das chamadas de uma aplicação Mule. Os eventos não dependem disso: toda chamada tem o seu correlation ID, em qualquer plano.

## O que foi testado

- **No CloudHub 2.0, com Mule 4.13.2, em 13 de dezembro de 2026.** A exportação por OpenTelemetry e um appender HTTP enviaram os eventos de uma chamada que falhou para outra aplicação nossa. Os eventos também estavam no log do CloudHub.
- **Em um Mule 4.11.0 Community Edition local**, com o collector `contrib` 0.140.0: a configuração acima transformou a linha em campos.
- **Não testado:** o Splunk ou outra ferramenta comercial, o Anypoint Monitoring, o volume de uma aplicação real e os traces.
