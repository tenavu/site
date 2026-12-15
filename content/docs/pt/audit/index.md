# tenavu-audit

Um conector que registra quem fez o quê na sua aplicação Mule: qual cliente, qual ação, em qual registro e como terminou. Cada registro é uma linha de JSON no log da sua aplicação.

Esta é a linha de um pagamento recusado, gravada no CloudHub 2.0:

{{line}}

## Quando usar

Use nas ações sobre as quais alguém pode perguntar meses depois: um pagamento, um pedido cancelado, um endereço trocado. Para seguir o que o flow faz, use o [tenavu-logger](../logger/index.md). Os dois funcionam juntos, e cada um funciona sozinho.

## O que você quer fazer?

| Eu quero | Leia |
|---|---|
| ver funcionando em uma aplicação | [A primeira linha de auditoria](first-line.md) |
| usar na minha aplicação | [Colocar na sua aplicação](install.md) |
| achar quem fez algo | [Achar quem fez alguma coisa](find-a-line.md) |
| registrar também as falhas e as recusas | [Registrar os três resultados](three-outcomes.md) |
| ter certeza de quem está na linha | [Dizer quem fez](who-did-it.md) |
| guardar as linhas por mais tempo | [Guardar as linhas](keep-the-lines.md) |
| procurar um campo do passo ou uma propriedade | [Configuração](configuration.md) |
| ver cada campo da linha | [A linha de auditoria](the-line.md) |
| saber o que ele não faz | [Limites](limits.md) |

## Do que ele precisa

| | |
|---|---|
| Coordenadas Maven | `com.tenavu:tenavu-audit-connector`, classifier `mule-plugin` |
| Versão | `1.0.0-SNAPSHOT`. A 1.0.0 ainda não saiu |
| Mule runtime | 4.9.0 ou mais novo |
| Java | 17 |
| Namespace XML | `http://tenavu.com/schema/mule/tenavu-audit`, prefixo `tenavu-audit` |
| Licença | Apache-2.0 |
