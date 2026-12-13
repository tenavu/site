# Escrever um bom pedido

As skills funcionam com um pedido de uma linha. Mas tudo o que o pedido não diz, o agente precisa adivinhar ou perguntar.

## O modelo

{{template}}

O modelo está em português, mas pode ser em qualquer língua. Apague a linha que não se aplica.

## O que escrever em cada linha

| Linha | Por que ajuda |
|---|---|
| Requisitos | É de onde saem os números R1, R2... Um arquivo é melhor do que um texto na conversa: ele fica no projeto |
| Contrato | O agente estende a especificação que existe, em vez de criar outra |
| Nossas regras | Nomes e padrões [da sua empresa](your-rules.md) |
| Quem chama | É o que mostra se a mesma chamada pode chegar duas vezes |
| O que ele chama | O agente não vê o outro sistema. Diga o que ele recebe e se aceita uma chamada repetida |
| Fora do escopo | Evita código que outro time já tem, como o login no gateway |
| Pronto quando | Dá ao agente um comando para conferir o próprio trabalho |

Você não precisa dizer o nome de um padrão. Diga o que acontece, como "o app repete a chamada quando perde a conexão", e a skill escolhe.

## O pedido da nossa sessão

Em 13 de dezembro de 2026, pedimos ao Claude Code um endpoint novo em um projeto de exemplo: o cancelamento de um pedido de compra. Este é o pedido, em inglês, como foi enviado.

{{request}}

## O que ele entregou

O [relatório da sessão](https://github.com/tenavu/site/blob/main/recordings/skills-report.md) está no nosso repositório, em inglês, como o agente escreveu.

- 15 requisitos: 12 do documento e 3 das regras da empresa.
- 18 testes, 14 deles novos. Todos passaram, e passaram de novo quando rodamos depois.
- O Idempotent Receiver aplicado. Nova tentativa e Circuit Breaker considerados e não aplicados, com o motivo.
- 7 decisões para nós. A primeira: duas das nossas regras não combinavam.

O sistema de pedidos é simulado nos testes. Foi uma sessão só, de cerca de 9 minutos, com o Claude Opus 5.5, e outra pode ter outro resultado.

## Pedidos menores

Também funcionam:

- "Revise este flow."
- "Esta API trava quando o serviço de crédito fica lento."
- "Escreva os testes MUnit deste endpoint."
