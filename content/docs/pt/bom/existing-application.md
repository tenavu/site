# Colocar numa aplicação que você já tem

O que fazer depende do `<parent>` do seu `pom.xml` hoje.

## Seu pom não tem parent

Acrescente o parent e tire o `<version>` das dependências que ele gerencia:

{{parent-block}}

As dependências gerenciadas estão nas páginas de referência do [tenavu-bom](tenavu-bom.md) e do [tenavu-platform-bom](tenavu-platform-bom.md). Mantenha a versão de todo o resto. Um projeto tem um parent só.

## Seu pom já tem um parent

Um projeto não pode ter dois. Você tem dois caminhos:

- **O seu parent herda o nosso,** se você pode alterá-lo. Veja [o parent da empresa](with-your-parent.md).
- **Você importa o BOM da plataforma** no seu próprio `pom.xml`. Um import traz as versões gerenciadas, com os escopos e os classifiers, e não traz propriedades, repositórios nem plugins, então esses continuam como estão. Veja [o import](with-your-parent.md#importe-o-bom-da-plataforma).

## Mude uma dependência de cada vez

Um `<version>` escrito numa dependência sempre vale mais que o gerenciado. Então você pode tirar as versões uma a uma, e o build continua funcionando no meio do caminho.

Antes de começar, guarde o pom que o Maven usa hoje e compare com o que você terá depois. [Ver quais versões você recebe](check-the-versions.md) mostra como.

## O que testamos

Testamos o parent na aplicação de exemplo e no template. Não migramos uma aplicação existente de uma empresa.
