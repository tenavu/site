# O que testamos

## Testado

- **Uma aplicação que usa só o parent do Maven Central,** sem repositório no `pom.xml` e com um `settings.xml` vazio, foi construída, teve o deploy feito no CloudHub 2.0 (uma organização trial) e respondeu. Ela usou a versão 1.1.0 do parent. A 1.1.1 só mudou o valor de `mule.product` (`MULE_CE` estava errado) e a documentação.
- **A aplicação de exemplo** faz o build nesta versão do parent, e os 22 testes de MUnit dela passam na Mule Community Edition.
- **O template** também faz o build nele, e os 3 testes dele passam.
- **Uma propriedade que muda uma versão da MuleSoft** muda essa versão no pom que o Maven usa.
- **A propriedade de um conector do tenavu** não chega a uma aplicação que herda o parent. Por isso [Mudar uma versão](change-a-version.md) manda escrever a versão na dependência.
- **Um script** confere que toda versão que os dois BOMs gerenciam está num repositório público, sem credencial.

## Não testado

- As configurações do Mule Enterprise: `mule.product` com `MULE_EE`, o relatório de cobertura e um repositório Enterprise.
- Abrir uma aplicação com o parent no Anypoint Studio ou no Anypoint Code Builder.
- Mover uma aplicação existente de uma empresa para o parent ou para o import.
- O import do BOM da plataforma por um parent de empresa, com o build feito de ponta a ponta. Lemos o pom que o Maven usa, e não fizemos o build.
