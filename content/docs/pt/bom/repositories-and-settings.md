# Repositórios e settings

**Resposta curta:** quando a sua aplicação herda o [tenavu-app-parent](tenavu-app-parent.md), você não configura nada. Nenhuma entrada no `settings.xml` e nenhum bloco `<repositories>` no seu pom.

## De onde vem cada coisa

| O que o Maven baixa | De onde | Quem avisa o Maven |
|---|---|---|
| O parent e os BOMs (`com.tenavu`) | Maven Central | O próprio Maven: o Central é o repositório padrão dele |
| Os conectores do tenavu | Maven Central | O próprio Maven |
| Os conectores, módulos e o MUnit da MuleSoft | Os repositórios da MuleSoft e do Anypoint Exchange | O parent os declara, e a sua aplicação os herda |
| O Mule Maven Plugin e o plugin do MUnit | O repositório de plugins da MuleSoft | O parent o declara, e a sua aplicação o herda |

A página do [tenavu-platform-bom](tenavu-platform-bom.md#os-repositorios-que-ele-declara) lista os repositórios com os endereços.

Nós conferimos: o [template](https://github.com/tenavu/tenavu-app-template) fez o build com um `settings.xml` vazio e um repositório local vazio, e o Maven baixou tudo de que precisou. Rodamos `mvn package` com os testes pulados.

## Se você importa o BOM da plataforma em vez de herdar o parent

Um import traz versões, e não traz repositórios. Declare os repositórios da MuleSoft, e o de plugins, no seu próprio pom, como [Usar com o parent da sua empresa](with-your-parent.md#importe-o-bom-da-plataforma) mostra. O Maven Central continua sem precisar de nada.

## Se a sua empresa tem um gerenciador de repositórios

Muitas empresas passam todos os downloads por um gerenciador de repositórios, como o Nexus ou o Artifactory, com um mirror no `settings.xml`:

{{mirror}}

Um mirror de `*` recebe todas as requisições, inclusive as dos repositórios que o parent declara. Então o gerenciador precisa servir o Maven Central e os repositórios da MuleSoft, como proxies ou como grupos. Quando não serve, o build falha com uma dependência ou um plugin que não pode ser resolvido, e a mensagem diz o repositório que o Maven pediu. Peça a quem cuida do gerenciador para adicionar esse repositório. O [guia de mirrors do Maven](https://maven.apache.org/guides/mini/guide-mirror-settings.html) explica as opções, inclusive o `mirrorOf` para só alguns repositórios.

Um proxy da rede da sua empresa é outra parte do `settings.xml`: veja o [guia de proxies do Maven](https://maven.apache.org/guides/mini/guide-proxies.html).

## Quando algo precisa de credencial

Os artefatos que o tenavu gerencia, de repositórios públicos, não precisam de nenhuma. O repositório do Mule Enterprise precisa: o `server` dele vai no `settings.xml`, nunca num pom. [Mule Enterprise](with-your-parent.md#mule-enterprise) mostra como.

## Veja o que o Maven vai usar

Para ver os repositórios que o seu build recebe do parent:

```bash
mvn help:effective-pom
```

Procure `<repository>` e `<pluginRepository>` na saída. Para ver o que um build limpo baixa, use uma vez um repositório local novo:

```bash
mvn -Dmaven.repo.local=/tmp/clean-repo clean verify
```

## O que não testamos

- Um build por um gerenciador de repositórios. O comportamento acima é do Maven, e não rodamos um.
- O repositório do Mule Enterprise, que precisa da credencial da sua empresa.
