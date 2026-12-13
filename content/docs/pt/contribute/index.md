# Mudar um conector

Esta página é para você que quer corrigir um conector, ou acrescentar algo a ele. Para usar um, você não precisa de nada disto.

Cada conector é um projeto Java próprio no GitHub. Eles são de código aberto, com a licença Apache-2.0.

## Onde fica a sua mudança

| Você quer mudar | Comece em |
|---|---|
| Só um conector, como um bug | [tenavu-logger](https://github.com/tenavu/tenavu-logger), [tenavu-errors](https://github.com/tenavu/tenavu-errors) ou [tenavu-audit](https://github.com/tenavu/tenavu-audit) |
| O nome de um campo, uma regra que esconde dados ou o formato da resposta de erro | [tenavu-contract](https://github.com/tenavu/tenavu-contract), e depois os conectores |
| Uma página deste site | [site](https://github.com/tenavu/site) |

Para algo novo, ou uma mudança no que ele faz, abra uma issue antes e espere a resposta. Assim você não constrói algo que não vai ser aceito.

> Um segredo ou um número de cartão passou onde o contrato diz que ele é escondido? Não abra uma issue nem um pull request. [Avise em particular](https://github.com/tenavu/.github/blob/main/SECURITY.md).

## Até onde vai uma mudança no contrato

[O contrato](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md) é um documento, com schemas e dados de teste. Ele diz o que os três conectores têm em comum:

| Parte do contrato | Quem segue |
|---|---|
| 1. O evento de log | Os três |
| 2. Como os dados são escondidos | O tenavu-logger, inteira. Os outros dois, o que funciona sem configuração: segredos, cartões, e-mails, IBANs, telefones e endereços IP |
| 3. A resposta de erro | O tenavu-errors. O tenavu-logger, o que o log diz sobre essa resposta |
| 4. A linha de auditoria | O tenavu-audit |

A ordem é sempre esta:

1. Mude o contrato, em um pull request só dele, e espere o merge.
2. Nada muda nos conectores ainda. Cada um tem uma cópia do contrato, de um commit.
3. Em cada conector que segue aquela parte, um pull request pega a cópia nova e muda o código. Os passos estão no `docs/architecture.md` dele: os links estão [abaixo](#onde-estao-as-coisas-no-codigo).

Por isso, dois conectores podem seguir commits diferentes por um tempo.

Três coisas também ligam os conectores, no código:

- **O código que esconde dados é copiado.** O original está no tenavu-logger. Uma correção lá precisa ir para os outros dois.
- **O tenavu-logger lê uma variável que o tenavu-errors deixa:** `tenavuErrorStatus`. Este nome está no contrato: uma mudança começa lá.
- **Um handler do tenavu-errors chama o tenavu-logger.** O arquivo `errors-with-logger.xml` usa a operação `log`. Se você mudar essa operação, [teste os dois juntos](tests.md).

## Onde estão as coisas no código

Os três têm as mesmas pastas:

| Pasta | O que tem |
|---|---|
| `src/main/java` | O código. Comece pela classe cujo nome termina em `Operations`: ela tem o que você vê no Studio |
| `src/main/resources` | Arquivos que vão dentro do conector |
| `src/test/java` | Testes do código Java. Quase todos rodam sem o Mule |
| `src/test/munit` | Testes em um Mule de verdade |
| `src/test/resources/contract` | A cópia do contrato. Um script atualiza: não edite à mão |
| `openspec/specs` | O que o conector precisa fazer |
| `docs` | Como ele é feito, e os limites dele |

O que cada classe faz está no repositório de cada um, em inglês: [tenavu-logger](https://github.com/tenavu/tenavu-logger/blob/main/docs/architecture.md), [tenavu-errors](https://github.com/tenavu/tenavu-errors/blob/main/docs/architecture.md) e [tenavu-audit](https://github.com/tenavu/tenavu-audit/blob/main/docs/architecture.md).

## Teste

Você precisa do Java 17 e do Maven 3.9. Sem licença e sem senha: o build roda no Mule Community Edition. Na pasta do conector:

```bash
mvn clean verify
```

O mesmo build roda no seu pull request, com mais algumas conferências. Depois, [teste com aplicações inteiras](tests.md), se a mudança afeta como uma aplicação sobe, ou dois conectores juntos.

Uma mudança no contrato precisa de mais do que um build verde. Os testes não veem uma regra que mudou só no texto. O contrato em si não usa Maven: o README dele tem [o comando que faz a conferência](https://github.com/tenavu/tenavu-contract#checking-the-repository).

## Envie

[Como contribuir](https://github.com/tenavu/.github/blob/main/CONTRIBUTING.md) tem as regras, em inglês. As principais:

- Uma mudança em cada pull request, com os testes dela.
- Coloque o sign-off em cada commit, com `git commit -s`: ele diz que você pode enviar este código.
- Escreva o código, os commits e o pull request em inglês.
- Se quem usa precisa saber da mudança, as docs deste site mudam também, em inglês e português.
