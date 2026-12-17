# Mudar uma versão

Como mudar uma versão depende de quem é a dona dela.

## Um conector ou módulo da MuleSoft, ou o MUnit

Quando o seu pom herda [o parent](tenavu-app-parent.md), defina a propriedade dessa versão no seu próprio pom:

{{override-property}}

A propriedade de cada artefato está nas tabelas do [tenavu-platform-bom](tenavu-platform-bom.md). A maioria tem o nome do artefato, mas não todas. A propriedade `munit.version`, por exemplo, define a versão dos dois artefatos do MUnit e do plugin do MUnit.

Se você importa o BOM da plataforma em vez de herdar o parent, uma propriedade não chega ao BOM. Escreva a versão na dependência, como abaixo.

## Um conector do tenavu

Escreva a versão na dependência. O número abaixo é só o que existe hoje; escreva o que você precisa:

{{override-version}}

A propriedade de um conector do tenavu não funciona no seu pom. Os conectores do tenavu chegam por um import, e um import traz as versões gerenciadas e não propriedades. Definimos `tenavu.logger.version` com outro número numa aplicação que herda o parent, e o pom que o Maven usou manteve o antigo.

## Depois de mudar uma

- **Uma versão que você escreve fica.** Quando você passa para uma versão nova do parent, ele não muda a sua. Revise-as ao atualizar.
- **Confira o resultado.** [Ver quais versões você recebe](check-the-versions.md).
