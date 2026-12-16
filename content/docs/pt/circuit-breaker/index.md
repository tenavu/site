# tenavu-circuit-breaker

Um conector que faz a sua aplicação Mule parar de chamar um sistema que continua falhando. Quando muitas das últimas chamadas falharam, ele abre o circuito: por um tempo a chamada não é feita, e o seu flow recebe um erro na hora. Depois, uma chamada de teste decide se o circuito fecha de novo.

Esta é a resposta que um cliente recebeu enquanto o circuito em volta do processador do cartão do exemplo estava aberto:

{{answer}}

O processador do cartão não foi chamado. Gravada no teste MUnit do exemplo, no Mule Community Edition 4.9.1.

## Quando usar

Use em volta de uma chamada a outro sistema que o seu cliente espera, quando esse sistema pode ficar fora do ar ou lento por um tempo: uma chamada HTTP a um backend, por exemplo. Com o circuito aberto, o cliente recebe uma resposta na hora em vez de esperar um timeout, e o sistema ganha tempo para voltar.

Não é para um batch ou um consumidor de fila que pode tentar de novo depois. Ali, um retry com espera basta.

Ele funciona sozinho. Com o [tenavu-errors](../errors/index.md), o circuito aberto ganha uma resposta própria. Com o [tenavu-logger](../logger/index.md), o evento da chamada diz que o circuito estava aberto.

## O que você quer fazer?

| Eu quero | Leia |
|---|---|
| usar na minha aplicação | [Colocar na sua aplicação](install.md) |
| dar ao cliente uma resposta clara com o circuito aberto | [Responder com o circuito aberto](when-open.md) |
| decidir quando ele abre e por quanto tempo | [Escolher os números](numbers.md) |
| consultar um parâmetro | [Parâmetros](parameters.md) |
| saber o que ele não faz, e o que acontece entre réplicas | [Limites](limits.md) |

## Do que ele precisa

| | |
|---|---|
| Coordenadas Maven | `com.tenavu:tenavu-circuit-breaker-connector`, classifier `mule-plugin` |
| Versão | `2.1.1`, no Maven Central |
| Mule runtime | 4.9.1 ou mais novo |
| Java | 17 |
| Namespace XML | `http://tenavu.com/schema/mule/tenavu-circuit-breaker`, prefixo `tenavu-circuit-breaker` |
| Licença | Apache-2.0 |
