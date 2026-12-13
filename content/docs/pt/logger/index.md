# tenavu-logger

Um conector que escreve o que a sua aplicação Mule faz, em uma linha de JSON para cada evento. Ele preenche os campos que o Mule já conhece, esconde segredos e dados pessoais, e escreve no log da sua aplicação.

No CloudHub, esse é o log que você abre no Runtime Manager. [A mesma linha também pode ir para outras ferramentas](send-the-events.md).

## O que você usa

| No seu flow | O que faz |
|---|---|
| `tenavu-logger:log` | Escreve um evento |
| `tenavu-logger:log-request` | Um scope em volta da chamada a outro sistema: um evento antes e um depois |
| `tenavu-logger:log-json` | Escreve um evento e também entrega o JSON dele ao seu flow |

## Por onde começar

- É a primeira vez: [Os primeiros eventos](first-events.md), com uma aplicação pronta para rodar.
- Você já tem uma aplicação: [Colocar na sua aplicação](install.md).
- Você não quer mexer nos flows: [Registrar sem mudar os flows](automatic-events.md).

## De onde vem o código

Quase todo o código destas páginas é do [tenavu-examples](https://github.com/tenavu/tenavu-examples), uma API de pagamentos com os três conectores. [Veja o que ele tem e o que os testes dele conferem](../../example/). O caminho do arquivo está acima de cada trecho. Quando uma página mostra um código que não está no exemplo, ela avisa.

> A versão 1.0.0 ainda não saiu. O que você pode testar hoje é a `1.0.0-SNAPSHOT`, que pode mudar.
