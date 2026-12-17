# As versões da sua aplicação Mule, num lugar só

Uma aplicação Mule tem dezenas de dependências: conectores, módulos, plugins e o MUnit. No Maven, cada uma carrega uma versão. Duas aplicações do mesmo time logo passam a usar duas versões do conector HTTP, e ninguém sabe dizer qual é a certa.

O Maven sabe guardar as versões num lugar só:

- Um **BOM** (bill of materials, a lista de materiais) é um `pom.xml` cujo único trabalho é guardar uma lista de versões. Seu projeto o importa, e uma dependência sem `<version>` usa a versão que está na lista. No XML, a lista é o bloco `dependencyManagement`.
- Um **parent** é um `pom.xml` que o seu herda. Ele traz tudo o que um BOM traz, e também os plugins e as configurações.

A mesma dependência, antes e depois:

{{before}}

{{after}}

## Três arquivos

O tenavu publica três, com o mesmo número de versão. Cada um tem tudo o que o de cima da tabela tem, e acrescenta o seu.

{{stack}}

## Por onde começar

- **Você é novo no Maven, ou no Mule com Maven:** leia esta página e depois [a primeira aplicação no parent](first-application.md). Nada mais precisa ser configurado: [repositórios e settings](repositories-and-settings.md) explica por quê.
- **Você cuida da plataforma de uma empresa:** leia [usar com o parent da sua empresa](with-your-parent.md), [repositórios e settings](repositories-and-settings.md) e as três páginas de referência, e depois [veja as versões](check-the-versions.md).

## Qual usar

- **Você está começando uma aplicação:** use o parent. [A primeira aplicação no parent](first-application.md) tem um `pom.xml` completo, e o [tenavu-app-template](https://github.com/tenavu/tenavu-app-template) é uma API pequena que já usa o parent.
- **Você já tem uma aplicação:** [coloque no seu pom.xml](existing-application.md).
- **Sua empresa tem um parent próprio:** [importe o BOM da plataforma, ou faça o seu parent herdar o nosso](with-your-parent.md).
- **Você só quer os conectores do tenavu:** importe o [tenavu-bom](tenavu-bom.md).

## Onde estão

{{central}}

## O que eles não fazem

- **Não baixam nada.** Gerenciar uma versão só diz qual usar. Sua aplicação recebe as dependências que ela declara.
- **Não fazem deploy.** A pipeline escolhe como e onde o deploy da aplicação é feito.
- **Não são Mule Enterprise.** Os padrões são a Mule Community Edition e repositórios públicos. Uma empresa com Mule Enterprise [define os valores dela no parent dela](with-your-parent.md#mule-enterprise).
