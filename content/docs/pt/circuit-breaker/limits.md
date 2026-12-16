# Limites

## O que ele não faz

- Ele não tenta a chamada de novo. Use o retry do conector que você chama, ou `until-successful`.
- Ele não põe limite de tempo na chamada. Ponha no conector que você chama: uma chamada que espera só conta quando termina.
- Ele não dá uma resposta alternativa. O seu error handler dá.
- Ele não escreve log próprio. Com o [tenavu-logger](../logger/index.md), o evento da chamada tem o erro.
- O lugar onde o estado fica não pode ser mudado.

## Entre réplicas

No CloudHub 2.0, o Object Store persistente é dividido entre as réplicas de uma aplicação, então um circuito aberto por uma réplica está aberto para as outras. Com dois limites:

- **Sem trava entre réplicas.** Duas réplicas que escrevem a mesma chave quase ao mesmo tempo podem sobrescrever uma à outra: a última vence.
- **A primeira escrita de uma chave.** Se duas réplicas escrevem uma chave pela primeiríssima vez no mesmo momento, cada uma pode ficar com a sua cópia. Em um teste com 2 réplicas, duas primeiras chamadas ao mesmo tempo não deram erro, e depois o circuito precisou de 8 falhas para abrir em vez de 5. Isso combina com este limite, mas não dá para provar de fora das réplicas.

[Como isso foi descoberto](https://github.com/tenavu/tenavu-circuit-breaker#limits-of-shared-state), no repositório do conector.

## O tempo que ele soma

Cada chamada que passa lê e escreve o Object Store duas vezes; uma bloqueada, uma vez. No CloudHub 2.0, com 2 réplicas de 0,1 vCore e nenhuma outra carga, isso somou 5,6 ms à mediana das chamadas. [Como foi medido](https://github.com/tenavu/tenavu-circuit-breaker-demo/blob/2d69847/evidence/BRU-58/latency-summary.md). Foi medido com o mesmo código antes de o conector entrar no tenavu, quando ele se chamava `mule4-circuit-breaker`.

## O que foi testado

- **Mule 4.9.1 Community Edition:** os testes do próprio conector, o teste do exemplo de um circuito que abre e fecha, e [aplicações inteiras](../contribute/tests.md): um erro fora da lista, duas chaves que não afetam uma à outra, uma chamada de teste que falha e abre o circuito de novo, e o scope sem elemento global.
- **No CloudHub 2.0, com 2 réplicas, em 25 de setembro de 2026:** o tempo acima. O circuito abriu e bloqueou chamadas nas duas réplicas, mas cada réplica tinha visto 5 falhas antes de bloquear, então essa execução não prova que o estado é dividido: ela é consistente com isso. Isso rodou com uma versão 1.x do `mule4-circuit-breaker`, o mesmo código com os nomes antigos. [As evidências](https://github.com/tenavu/tenavu-tests/tree/main/evidence/circuit-breaker-cloudhub-2).

## O que não foi testado

- A versão 2.1.0 no CloudHub, e os quatro conectores do tenavu juntos lá.
- Uma execução no CloudHub que mostre uma réplica bloqueando chamadas por falhas que a outra viu.
- Muitas réplicas sob carga ao mesmo tempo.

## O que vale para todos os conectores

- [O que olhar quando falta alguma coisa](../connectors/index.md).
- [Como remover um](../connectors/remove.md).
