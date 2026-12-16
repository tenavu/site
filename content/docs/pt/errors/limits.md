# Limites

## O que ele não faz

- Não tenta de novo, não abre circuito, não avisa ninguém e não manda para uma fila de erros.
- Não traduz as mensagens.
- Não lê a política de dados da sua empresa (`tenavu/policy.yaml`).
- Sozinho, o evento dele não tem mensagem, causas nem corpo. [O logger](with-logger.md) acrescenta.

## Nos extremos

- O corpo de outro sistema só é lido até 1 MiB, e só quando o Mule pode ler de novo. Fora disso, nada dele sobe.
- Quando um `error-mapping` muda o tipo no caminho, o evento descreve o primeiro tipo. O cliente pode receber a resposta do segundo.
- Quando uma rota do `scatter-gather` chama um flow privado, a falha dela escreve um evento ali, e o `scatter-gather` escreve outro. Com a chamada direto na rota, só existe o do `scatter-gather`.
- Depois de outras 10.000 falhas, uma que é tratada de novo é escrita de novo.
- O processador simulado do exemplo leva 5 segundos para responder a um `"simulate": "timeout"`, e segura a réplica enquanto isso. Com 0.1 vCore, espere um pouco depois dele, ou a próxima chamada também pode receber 504.

## O que foi testado

- **O exemplo, no CloudHub 2.0, com Mule 4.9.17 e Java 17, em 13 de dezembro de 2026.** Publicado com o Maven, em uma réplica de 0.1 vCore. O cartão recusado, o tempo esgotado, a falha do processador e o valor acima do limite deram as respostas de [O primeiro erro tratado](first-application.md#tente-outras-falhas). O log não tinha nenhum número de cartão.
- **As três aplicações** do [tenavu-tests](https://github.com/tenavu/tenavu-tests/tree/main/layers), no CloudHub 2.0, com Mule 4.9.17 e Java 17, em 10 de dezembro de 2026: os 12 cenários delas. Cada API chamou a seguinte pelo endereço público, com `HTTPS` e a porta 443.
- **Mule 4.13.2, no CloudHub 2.0:** uma aplicação e uma falha, um 401 do sistema de baixo. Ela recebeu o 500 da [tabela](error-table.md).
- **Mule 4.9.0 Community Edition:** os testes do próprio conector e o exemplo.

## O que não foi testado

- Runtimes fora do 4.9 e do 4.13.2. A maior parte dos testes rodou no 4.9; no 4.13.2, só um caso, no CloudHub 2.0.
- Uma execução no Anypoint Studio ou no Anypoint Code Builder: nenhuma está registrada.
- Flows que começam em um tópico, e erros levantados por um source.
- `read-composite` com uma organização real do Salesforce.
- O [endpoint interno](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths) que uma aplicação tem em um private space.

## O que vale para todos os conectores

- [O tempo que eles somam a uma chamada](../connectors/time.md).
- [O que olhar quando falta alguma coisa](../connectors/index.md).
- [Como remover um](../connectors/remove.md).
