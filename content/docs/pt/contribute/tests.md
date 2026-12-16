# Testar com aplicações inteiras

O [tenavu-tests](https://github.com/tenavu/tenavu-tests) tem aplicações Mule que usam os conectores, um de cada vez e juntos. Ele mostra o que os testes de um conector só não mostram, como uma aplicação que não pode subir com uma propriedade errada.

Ele é para quem muda um conector. Para aprender a usar um, veja [o aplicativo de exemplo](../../../example/).

## Rode com a sua mudança

Você precisa do Java 17, do Maven 3.9 e do Git. Coloque os dois projetos lado a lado:

```bash
git clone https://github.com/tenavu/tenavu-errors.git
```

```bash
git clone https://github.com/tenavu/tenavu-tests.git
```

Se você vai enviar a mudança, clone o seu fork do conector no lugar do primeiro.

Faça a sua mudança em `tenavu-errors`. Depois, dentro de `tenavu-tests`:

```bash
TENAVU_ERRORS=../tenavu-errors sh scripts/run.sh
```

- Para os outros conectores, use `TENAVU_LOGGER`, `TENAVU_AUDIT` e `TENAVU_CIRCUIT_BREAKER`. Você pode informar mais de um.
- Você não precisa fazer o commit da mudança antes.
- Os conectores que você não informa vêm do Maven Central, nas versões do `pom.xml` dele.
- Todas as aplicações usam a versão da sua pasta, seja qual for.

A primeira vez demora mais: ele baixa muita coisa.

## Leia o resultado

As primeiras linhas dizem de onde veio cada conector. Confira se o seu veio da sua pasta:

```text
tenavu-errors 1.0.1-SNAPSHOT installed from the folder ../tenavu-errors
```

Depois há uma linha para cada grupo de testes, com `passed` ou `failed` e o arquivo do log dele.

## O que ele testa

| Conector | Testes |
|---|---|
| tenavu-logger | Os eventos automáticos, uma política de dados em um jar da empresa, a sessão de debug, o resumo e o elemento global. Propriedades erradas que impedem a aplicação de subir |
| tenavu-errors | A tabela padrão, e a tabela de uma empresa em um jar. Uma tabela errada, ou a falta do ambiente, que impede a aplicação de subir |
| tenavu-audit | Um passo sem resultado, sem configuração, sem ambiente ou com uma camada desconhecida. Cada um impede a aplicação de subir |
| tenavu-circuit-breaker | Um erro que não conta, dois circuitos independentes, uma chamada de teste que falha e abre de novo, e o scope sem elemento global |
| tenavu-errors e tenavu-logger | Um evento para cada falha, e o que acontece com o handler errado |

## Três aplicações que se chamam

A pasta [`layers`](https://github.com/tenavu/tenavu-tests/tree/main/layers) tem três APIs e uma fila. Elas mostram um ID e um erro passando de uma aplicação para a outra. Elas rodam em Docker, e podem ir para o CloudHub 2.0 com um script.

A pasta [`bench`](https://github.com/tenavu/tenavu-tests/tree/main/bench) mede o tempo que os conectores acrescentam.

> Estas duas usam os conectores que já estão publicados. Elas não testam a sua mudança.

## Quando rodar

Nada roda isto por você, e ele não bloqueia um pull request. Rode antes de enviar uma mudança que afeta como uma aplicação sobe, ou dois conectores juntos, e diga no pull request o que você rodou.

Ele roda no Mule Community Edition. Ele não mostra como a sua mudança se comporta no CloudHub.
