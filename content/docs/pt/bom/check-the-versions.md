# Ver quais versões você recebe

O Maven mostra o que decidiu. Rode os dois na pasta do seu `pom.xml`.

## O pom que o Maven usa

```bash
mvn help:effective-pom
```

Ele mostra o seu pom depois de aplicados o parent e os imports. Olhe o bloco `dependencyManagement`: cada dependência gerenciada está lá, com a versão. Uma propriedade que você definiu no seu pom já aparece aplicada.

## As dependências que a sua aplicação recebe

```bash
mvn dependency:tree
```

Ele lista todas as dependências da aplicação, com a versão que vence, e as que outras dependências trazem.

## Antes e depois de uma mudança

Guarde a primeira saída num arquivo antes de mudar o pom e rode de novo depois. Comparar as duas mostra exatamente quais versões mudaram. Faça o mesmo quando atualizar para uma versão nova do parent. O que mudou em cada versão está nas [releases do tenavu-bom](https://github.com/tenavu/tenavu-bom/releases).
