# tenavu-bom

O menor dos três. Ele gerencia as versões dos quatro conectores do tenavu, e mais nada: nenhum repositório, nenhum plugin e nenhuma configuração para o seu build. Os conectores estão no Maven Central, que o Maven já usa.

## O que ele gerencia

{{bom-table}}

A propriedade de cada versão fica dentro deste BOM. Mudá-la no seu próprio pom não altera a versão, como [Mudar uma versão](change-a-version.md) explica.

## Como usar

Importe no seu `pom.xml`:

{{import-bom}}

Depois escreva a dependência de cada conector que você usa, sem versão:

{{logger-dependency}}

O classifier `mule-plugin` vai em todo conector, porque as versões são gerenciadas com ele.

## Onde está

{{central}}
