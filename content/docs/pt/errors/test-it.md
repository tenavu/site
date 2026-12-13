# Testar o tratamento de erros

Teste o que o cliente recebe: chame o endpoint por HTTP e confira o status e o corpo. Um teste que chama o flow direto pula o listener, e é no listener que um bloco esquecido aparece.

Este teste do [exemplo](first-application.md) recusa um cartão e confere o status, o código e o ID:

{{test}}

Ele chama a aplicação por este sub-flow:

{{test-call}}

## Quatro coisas que fazem o teste funcionar

- **Aceite qualquer status.** Sem o `response-validator`, a chamada do próprio teste falha com um 402 antes de você conferir.
- **Use uma porta livre.** Os `dynamicPorts` do `munit-maven-plugin` trocam o `http.port` durante o teste, então ele não depende de a 8081 estar livre. Está no [pom.xml do exemplo](first-application.md#os-arquivos).
- **Defina o ambiente.** A aplicação em teste também precisa de `tenavu.environment.name`.
- **Ligue os flows.** Liste o flow principal, o flow da operação e o sistema simulado em `munit:enable-flow-sources`.

## Um 404 de mock não é um 404

`HTTP:TIMEOUT` é um erro sem resposta, então o mock dele é fiel. `HTTP:NOT_FOUND` é diferente. Em uma chamada real, o conector lê o status na resposta, e um erro de mock não tem resposta. No teste, a resposta vira um 500.

Para testar um status que outro sistema responde, chame um pequeno flow HTTP que responde esse status, no lugar do mock. O exemplo faz isso com o processador do cartão simulado. [Veja todos os testes dele](../../../example/#tests).
