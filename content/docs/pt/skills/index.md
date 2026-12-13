# Skills do tenavu

Seis plugins para o Claude Code que mudam como ele trabalha em um projeto Mule 4. Ele começa pelos requisitos, escreve o contrato antes do código e testa cada endpoint.

Não há comando para aprender. Você descreve o trabalho, e as skills entram quando o pedido combina com elas.

## O que cada plugin faz

| Plugin | O que faz |
|---|---|
| `api-first` | Numera os requisitos antes do código, chama os outros plugins e confere cada requisito no fim |
| `api-contracts` | Faz cada endpoint começar pelo contrato, em OpenAPI ou RAML |
| `integration-patterns` | Acha onde uma mensagem repetida causa dano, e aplica o Idempotent Receiver |
| `resilience-patterns` | Acha onde um sistema lento derruba a aplicação: Circuit Breaker, nova tentativa, sessão que expira e muitas chamadas em paralelo |
| `engineering-profile` | Aplica [as regras do seu projeto e da sua empresa](your-rules.md) |
| `mule-engineering` | Escreve flows, DataWeave, o router APIkit, testes MUnit e conectores |

Os dois plugins de padrões também dizem quando um padrão **não** é necessário.

## O que você recebe

1. O que já existia no projeto e foi aproveitado.
2. A lista dos requisitos, numerados (R1, R2...).
3. O contrato, o código e os testes.
4. Cada padrão considerado, aplicado ou não, com o motivo.
5. As decisões que são suas.
6. Uma tabela com cada requisito: feito e testado, feito sem teste, ou não feito.

## Por onde começar

- Ainda não tem os plugins: [Instalar](install.md).
- Vai pedir a primeira mudança: [Escrever um bom pedido](the-request.md).
- Sua empresa tem padrões próprios: [Usar as suas regras](your-rules.md).
