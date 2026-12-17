# Usar com o parent da sua empresa

Muitas empresas mantêm um parent POM próprio, com os repositórios, os plugins e as regras dela. Há dois caminhos para acrescentar as versões do tenavu sem abrir mão dele.

## Faça o seu parent herdar o nosso

Se você pode alterar o parent da empresa, faça-o herdar o parent do tenavu:

{{company-parent-pom}}

As aplicações mantêm o parent delas como está, e passam a receber todas as versões:

{{company-parent}}

É o caminho mais simples. As versões, os plugins e as propriedades do parent do tenavu chegam a todas as aplicações da empresa, e o parent da empresa pode mudar qualquer um deles, menos as versões dos conectores do tenavu: para esses, escreva a versão na dependência, ou no `dependencyManagement` do parent da empresa.

## Importe o BOM da plataforma

Se o seu parent não pode mudar, importe o BOM da plataforma no `pom.xml` da aplicação:

{{import-platform}}

Um import traz as versões gerenciadas, e não traz propriedades, repositórios nem plugins. Os artefatos da MuleSoft não estão todos no Maven Central, então o seu pom também declara os repositórios:

{{repositories}}

E o dos plugins, se o seu parent não o tem:

{{plugin-repository}}

O Mule Maven Plugin e o plugin do MUnit também ficam por sua conta, já que um import não os traz.

## Mule Enterprise

Os padrões do parent do tenavu são para a Mule Community Edition e repositórios públicos. Uma empresa com Mule Enterprise define os valores dela no parent da empresa.

A edição do runtime que o MUnit sobe e o relatório de cobertura (o resto está na [documentação do MUnit](https://docs.mulesoft.com/munit/latest/)):

{{ee-properties}}

O repositório dos artefatos Enterprise. O endereço é o da sua empresa:

{{ee-repository}}

A credencial fica fora dos POMs, no `settings.xml` da máquina ou da pipeline, num `server` com o mesmo `id` do repositório:

{{ee-server}}

Um profile no `settings.xml` que defina `mule.product` vale mais que qualquer POM. O tenavu não publica os artefatos Enterprise, e nada disto foi testado num runtime Mule Enterprise.
