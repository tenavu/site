# Limites

## O que ele não faz

- Não tenta de novo, não abre circuito, não avisa ninguém e não manda para uma fila de erros.
- Não traduz as mensagens.
- Não lê a política de dados da sua empresa (`tenavu/policy.yaml`).
- Sozinho, o evento dele não tem mensagem, causas nem corpo. [O logger](with-logger.md) acrescenta.

## Nos extremos

- O corpo de outro sistema só é lido até 1 MiB, e só quando o Mule pode ler de novo. Fora disso, nada dele sobe.
- Quando um `error-mapping` muda o tipo no caminho, o evento descreve o primeiro tipo. O cliente pode receber a resposta do segundo.
- Uma falha dentro de uma rota escreve um evento, e o `scatter-gather` escreve outro.
- Depois de outras 10.000 falhas, uma que é tratada de novo é escrita de novo.

## Onde foi testado

- **CloudHub 2.0:** o exemplo, e três aplicações que chamam umas às outras, no Mule 4.9.17. [O que rodou lá](cloudhub.md#o-que-foi-testado-la).
- **Mule 4.9.0 Community Edition:** os testes do próprio conector e o exemplo.

## O que não foi testado

- Qualquer runtime depois do 4.9.
- Flows que começam em um tópico, e erros levantados por um source.
- `read-composite` com uma organização real do Salesforce.
