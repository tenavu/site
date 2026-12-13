# Como a resposta é escolhida

## De quem é a culpa?

Cada padrão responde a uma pergunta do cliente: o que eu posso fazer?

- **Um tempo esgotado é 504, nunca 408.** O 408 diz que o cliente demorou para enviar a chamada. Aqui o cliente não fez nada errado: um sistema atrás de você não respondeu.
- **Um 500 de baixo é 502.** Um 500 seu diz que o defeito está na sua aplicação. Um 502 diz que está em um sistema que você chama.
- **Um 401 de baixo é 500.** A credencial recusada foi a da sua aplicação. Se o cliente recebesse 401, ele poderia tentar renovar o próprio token, e isso não ajudaria. O código `UPSTREAM_AUTH` diz a você o que foi.
- **Um 429 de baixo é 503.** Quem chamou demais foi a sua aplicação, não o cliente.
- **Um 404 de baixo continua 404.** Quando uma API chama outra, o que falta é quase sempre o que o cliente pediu. Se isso não vale para a sua chamada, crie uma linha.

## Novas tentativas

Quando o `until-successful` desiste, o Mule levanta `RETRY_EXHAUSTED`, que não diz nada sobre a causa. O conector olha o erro que foi repetido: um tempo esgotado continua 504, e um 404 continua 404. Uma linha sua para `RETRY_EXHAUSTED` vence.

## Várias falhas ao mesmo tempo

Em um `scatter-gather` ou `parallel-foreach`, mais de uma rota pode falhar. Cada rota é decidida sozinha. Quando todas dão o mesmo status, o cliente recebe esse status. Quando são diferentes, quem decide é a linha `ANY`, que por padrão é um 500. A resposta lista as rotas em `causes`.

## Um evento para cada falha

Uma falha pode passar por vários handlers no caminho. O conector lembra dela e escreve o evento só na primeira vez. Cada tentativa de um retry é uma falha própria, então duas novas tentativas de um flow privado que sempre falha dão três eventos. A memória guarda as últimas 10.000 falhas.

## Se o próprio conector falha

O cliente recebe um 500 sem nenhum texto sobre o que deu errado, e o log recebe um aviso só com a classe da exceção.
