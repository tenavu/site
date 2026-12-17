# A primeira aplicação no parent

Este é o menor `pom.xml` que faz o build de uma aplicação Mule no parent. Ele tem o conector HTTP, o logger do tenavu e o MUnit, e nenhuma das dependências tem versão.

{{minimal-pom}}

## O que cada parte faz

- **`<parent>`** dá as versões e os plugins. O `<relativePath/>` vazio faz o Maven procurar o parent no Maven Central, pelas coordenadas, e não na pasta de cima.
- **`<packaging>mule-application</packaging>`** faz do projeto uma aplicação Mule. O Mule Maven Plugin, que o parent gerencia, faz o build.
- **`<classifier>mule-plugin</classifier>`** vai em todo conector e módulo. As versões são gerenciadas com esse classifier, então uma dependência sem ele não encontra a versão.
- **As dependências do MUnit** não têm escopo aqui: o parent as gerencia com escopo `test`.

## O que o projeto também precisa

- **Um `mule-artifact.json` na raiz do projeto.** O Mule Maven Plugin e o plugin do MUnit só ligam quando o arquivo está lá. Sem ele, um projeto com esse packaging não faz o build.
- **Maven 3.9 e Java 17.** O parent aceita só o Maven 3.9, porque o Mule Maven Plugin não roda no 3.10.

## Faça o build

Você não precisa configurar o Maven antes: nenhuma entrada no `settings.xml` e nenhum bloco `<repositories>`. [Repositórios e settings](repositories-and-settings.md) explica de onde o Maven baixa, e o que fazer atrás de um gerenciador de repositórios da empresa.

```bash
mvn clean verify
```

O MUnit sobe um runtime Mule Community Edition por padrão (a propriedade `mule.product`), e o build só precisa de repositórios públicos.

## Se você usa Mule Enterprise

Os padrões são da Community Edition. Para o MUnit subir um runtime Enterprise, defina estas duas no seu pom e declare o repositório Enterprise da sua empresa, como [Usar com o parent da sua empresa](with-your-parent.md#mule-enterprise) mostra:

{{ee-properties}}

## De onde vem este pom

Ele foi escrito para esta página, com as dependências do template. O template faz o build neste parent e os testes dele passam. Este arquivo exato não teve o build feito sozinho.

## Comece por um projeto que funciona

O [tenavu-app-template](https://github.com/tenavu/tenavu-app-template) é uma API pequena com health check, os conectores logger e errors do tenavu e testes. Ele faz o build neste parent, sem versão em nenhuma dependência.
