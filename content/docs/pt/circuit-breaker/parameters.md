# Parâmetros

## O scope

`tenavu-circuit-breaker:execute`. Todo parâmetro é um atributo do scope.

| Parâmetro | Padrão | O que é |
|---|---|---|
| `circuitBreakerKey` | obrigatório | O nome do circuito. Chamadas com a mesma chave o dividem |
| `windowSize` | `20` | Quantos dos últimos resultados ele guarda |
| `minimumCalls` | `10` | Quantos resultados ele precisa antes de poder abrir |
| `failureRateThreshold` | `50` | Ele abre quando a porcentagem de falhas, arredondada para baixo, é maior que isso |
| `resetTimeout` | `30000` | Milissegundos aberto antes de uma chamada de teste |
| `permittedCallsInHalfOpen` | `1` | Chamadas de teste permitidas depois de `resetTimeout` |
| `successThreshold` | `1` | Chamadas de teste que precisam funcionar para fechar |
| `failureErrorTypes` | vazio | Os tipos de erro que contam como falha, `NAMESPACE:IDENTIFIER`, separados por vírgulas. Um subtipo de um deles também conta |

## O erro

| Tipo | Quando |
|---|---|
| `TENAVU-CIRCUIT-BREAKER:OPEN` | O circuito está aberto, ou todas as chamadas de teste dele já foram dadas. O que está dentro do scope não rodou |

Um erro do que roda dentro do scope chega ao seu flow como veio, conte como falha ou não.

## O elemento global

`tenavu-circuit-breaker:config` não tem campos, e o scope não se refere a ele. Você pode deixá-lo de fora.

## Onde o estado fica

No Object Store persistente do runtime, em um store chamado `tenavu-circuit-breaker-state`, uma entrada para cada chave. Isso não pode ser mudado. [O que isso quer dizer entre réplicas](limits.md#entre-replicas).
