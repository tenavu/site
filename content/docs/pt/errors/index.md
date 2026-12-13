# Documentação do tenavu-errors

Um error handler global para o Mule 4. Quando um flow falha, ele escolhe o status HTTP, prepara para o cliente uma resposta no formato da [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) e escreve um evento no log.

É a sua primeira vez? Comece por [o primeiro erro tratado](first-application.md). Você roda o exemplo e acompanha um cartão recusado.

| | |
|---|---|
| Coordenadas Maven | `com.tenavu:tenavu-errors-connector`, classifier `mule-plugin` |
| Versão | `1.0.0-SNAPSHOT`. A 1.0.0 ainda não saiu |
| Mule runtime | 4.9.0 ou mais novo |
| Roda em | [CloudHub 2.0](cloudhub.md), Anypoint Studio e Mule Community Edition |
| Java | 17 |
| Namespace XML | `http://tenavu.com/schema/mule/tenavu-errors`, prefixo `tenavu-errors` |
| Licença | Apache-2.0 |

## O que você quer fazer?

| Eu quero | Leia |
|---|---|
| ver funcionando em uma aplicação | [O primeiro erro tratado](first-application.md) |
| publicar no CloudHub | [Publicar no CloudHub 2.0](cloudhub.md) |
| colocar em uma API que já tem error handlers | [Em uma aplicação que já existe](existing-application.md) |
| dar um status e um código aos meus erros | [Criar os seus erros](your-own-errors.md) |
| mostrar ao meu cliente o erro de outra API nossa | [Repassar o erro de outra API](another-api.md) |
| ter a mensagem e as causas no log | [Usar com o tenavu-logger](with-logger.md) |
| importar o handler em vez de escrever | [Importar o handler pronto](shipped-handler.md) |
| saber quais partes de um composite do Salesforce falharam | [Ler um composite do Salesforce](salesforce-composite.md) |
| testar as minhas respostas de erro | [Testar o tratamento de erros](test-it.md) |
| procurar uma propriedade, um arquivo ou um nome | [Configuração](configuration.md) |
| saber qual status uma falha recebe | [A tabela de erros](error-table.md) |
| ver as entradas e saídas de cada operação | [Operações](operations.md) |
| ver cada campo da resposta e do evento | [A resposta e o evento](answer-and-event.md) |
