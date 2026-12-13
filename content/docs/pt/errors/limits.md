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

## Onde foi testado

- **CloudHub 2.0:** o exemplo, e três aplicações que chamam umas às outras, no Mule 4.9.17. [O que rodou lá](cloudhub.md#o-que-foi-testado-la).
- **Mule 4.13.2, no CloudHub 2.0:** uma aplicação e uma falha, um 401 do sistema de baixo. Ela recebeu o 500 da [tabela](error-table.md).
- **Mule 4.9.0 Community Edition:** os testes do próprio conector e o exemplo.

## O que não foi testado

- Qualquer outro runtime depois do 4.9.
- Uma execução no Anypoint Studio ou no Anypoint Code Builder: nenhuma está registrada.
- Flows que começam em um tópico, e erros levantados por um source.
- `read-composite` com uma organização real do Salesforce.

## O que vale para os três conectores

- [O tempo que eles somam a uma chamada](../connectors/time.md).
- [O que olhar quando falta alguma coisa](../connectors/index.md).
- [Como remover um](../connectors/remove.md).
