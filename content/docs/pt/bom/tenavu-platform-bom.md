# tenavu-platform-bom

Ele importa o [tenavu-bom](tenavu-bom.md) e acrescenta as versões dos conectores, módulos e artefatos do MUnit da MuleSoft, de repositórios públicos, que uma aplicação Mule 4.9 usa. É o arquivo para importar quando você mantém o seu parent.

## O que ele gerencia

Quatro grupos de artefatos. As tabelas dão o `groupId`, o artefato, a propriedade que guarda a versão e a versão.

### Conectores da MuleSoft

{{open-table}}

### Conectores que podem precisar do Mule Enterprise

O POM os mantém à parte porque eles podem precisar de um runtime ou de uma licença Enterprise para rodar. O BOM da plataforma só gerencia a versão deles. Quem diz o que cada um exige é a [documentação da MuleSoft](https://docs.mulesoft.com/).

{{maybe-ee-table}}

### Módulos

{{modules-table}}

### MUnit

Gerenciados com escopo `test`, então não entram no pacote da sua aplicação.

{{munit-table}}

## Os repositórios que ele declara

Os artefatos acima não estão todos no Maven Central. O BOM declara os repositórios da MuleSoft e do Anypoint Exchange:

{{repositories}}

O Maven os lê quando o seu pom herda o [tenavu-app-parent](tenavu-app-parent.md), que herda este BOM. Quando você importa o BOM, os repositórios não vêm junto, então declare-os no seu próprio `pom.xml`.

## Como usar

Importe, declare os repositórios acima e escreva as dependências sem versão:

{{import-platform}}

[Usar com o parent da sua empresa](with-your-parent.md) tem a configuração inteira.
