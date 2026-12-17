# tenavu-app-parent

Ele herda o [tenavu-platform-bom](tenavu-platform-bom.md), então tem todas as versões dos outros dois, e acrescenta o que uma aplicação Mule precisa para o build: os plugins e as configurações. É o arquivo para usar quando você começa uma aplicação.

## O que ele acrescenta

### Propriedades

Estas são as principais. Ele também define a codificação do código-fonte como UTF-8.

{{parent-properties}}

### Plugins

Ele gerencia a versão de cada plugin. O Mule Maven Plugin e o plugin do MUnit são gerenciados aqui e ligados na próxima seção.

{{parent-plugins}}

## Quando os plugins rodam

Só uma aplicação Mule tem um `mule-artifact.json`. O parent liga o Mule Maven Plugin e o plugin do MUnit quando o arquivo está no projeto, e não antes. Um projeto com packaging `pom`, como o parent de uma empresa, faz o build sem eles, e é isso que permite a um parent de empresa herdar dele. Um projeto com packaging `mule-application` e sem `mule-artifact.json` não faz o build.

## O que ele não tem

- **Deploy.** A pipeline faz o deploy da versão que você construiu. Mudar uma configuração de deploy não pede uma versão nova da sua aplicação.
- **Mule Enterprise.** Os padrões são da Community Edition, só com repositórios públicos. Veja [o parent da sua empresa](with-your-parent.md#mule-enterprise).

## O que a sua aplicação também herda

Como qualquer parent, ele passa adiante o `url`, as `licenses`, os `developers` e o `scm`. Declare os seus quando publicar a aplicação: o `url` herdado ganha o nome do artefato no fim, e não aponta para lugar nenhum.

## Como usar

{{parent-block}}

[A primeira aplicação no parent](first-application.md) tem um `pom.xml` completo.
