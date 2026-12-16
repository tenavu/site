# Escolher os números

O circuito guarda o resultado das últimas chamadas com a mesma chave. Ele abre quando muitas delas falharam, fica aberto por um tempo e depois deixa passar uma chamada de teste.

## Como ele decide

1. Ele guarda os últimos `windowSize` resultados. Cada um é uma falha (um erro de `failureErrorTypes`) ou não.
2. Até ter `minimumCalls` resultados, ele não abre.
3. Depois, ele abre quando a porcentagem de falhas, arredondada para baixo, é maior que `failureRateThreshold`. Com 50, 5 falhas em 10 chamadas não o abrem; 6 abrem.
4. Ele fica aberto por `resetTimeout` milissegundos.
5. Depois, deixa passar `permittedCallsInHalfOpen` chamadas de teste. Quando `successThreshold` delas funcionam, ele fecha. Uma que falha o abre de novo.

Um erro que não está na lista conta como uma chamada que funcionou. Ele continua chegando ao seu flow.

## Um conjunto para cada ambiente

No exemplo, os números são propriedades. Na sua máquina eles são pequenos, para que você veja o circuito abrir:

{{local}}

No ambiente do CloudHub, eles são os valores padrão do conector:

{{dev}}

> **Deixe-os fora do arquivo que todo ambiente lê.** No exemplo, o `config.yaml` é declarado antes do `config-local.yaml`, e uma chave que estava nos dois arquivos pegou o valor do `config.yaml`. Os números locais não valeram.

## Escolhas que não funcionam

- `minimumCalls` maior que `windowSize`: a janela nunca tem chamadas suficientes, e o circuito nunca abre.
- `successThreshold` maior que `permittedCallsInHalfOpen`: as chamadas de teste acabam antes de o circuito poder fechar, e então toda chamada é bloqueada, até que uma chamada de teste falhe e o abra de novo.

Um circuito que já existe mantém o `windowSize` com que foi criado, até fechar depois das chamadas de teste. Um valor novo vale a partir daí.

Cada parâmetro, com o seu valor padrão: [Parâmetros](parameters.md).
