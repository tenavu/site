# Operações

O conector tem duas operações. As duas precisam do namespace `http://tenavu.com/schema/mule/tenavu-errors` e de um `config-ref`.

## handle

Decide a resposta para um erro e escreve o evento dele. Use no seu [error handler global](existing-application.md#2-use-o-conector-no-seu-error-handler). Ela nunca falha: quando algo dá errado dentro dela, a resposta é um 500 e um aviso é escrito.

```xml
<tenavu-errors:handle config-ref="Tenavu_Errors_Config" target="handled"/>
```

**Entrada**

| Parâmetro | Tipo | Padrão | O que é |
|---|---|---|---|
| `config-ref` | referência | obrigatório | a configuração |
| `error` | erro do Mule | `#[error]` | o erro a tratar |
| `errors` | lista de objetos | `#[vars.tenavuErrorList]` | os itens do campo `errors` |
| `target`, `targetValue` | do próprio Mule | o payload | para onde vai o resultado |

**Saída**

| Campo | Tipo | O que é |
|---|---|---|
| `status` | número | o status HTTP para o cliente |
| `body` | texto | a resposta, em JSON |
| `headers` | objeto | `Retry-After`, ou vazio |
| `answersHttp` | verdadeiro ou falso | a execução começou em um HTTP listener |
| `firstHandling` | verdadeiro ou falso | é a primeira vez que esta falha é tratada |

Uma falha em um flow privado pode ser tratada ali e de novo no flow que o chamou. Só a primeira tem `firstHandling` verdadeiro, e só ela escreve o evento. Com `loggerWritesEvent="true"` nada é escrito: registre você quando `firstHandling` for verdadeiro.

**Erros:** nenhum.

## read-composite

Acha as partes que falharam na resposta de um composite do Salesforce. Veja [como usar](salesforce-composite.md).

```xml
<tenavu-errors:read-composite config-ref="Tenavu_Errors_Config" target="composite"/>
```

**Entrada**

| Parâmetro | Tipo | Padrão | O que é |
|---|---|---|---|
| `config-ref` | referência | obrigatório | a configuração, cuja tabela decide cada causa |
| `response` | objeto, texto JSON ou stream | `#[payload]` | a resposta do composite |
| `target`, `targetValue` | do próprio Mule | o payload | para onde vai o resultado |

**Saída**

| Campo | Tipo | O que é |
|---|---|---|
| `outcome` | texto | `success`, ou `partial` quando alguma parte falhou |
| `causes` | lista de objetos | as primeiras 20 partes que falharam |
| `causesOmitted` | número | quantas mais falharam |
| `failedStatuses` | lista de números | o status de cada parte que falhou |

Cada causa tem `type`, `title`, `status`, `detail` e `origin`, e `code` quando a sua linha tem um. Também tem o `referenceId` do Salesforce, e o `errorCode` dele como `upstreamCode`. Um `errorCode` com algo além de letras, dígitos e `_`, ou com mais de 80 caracteres, fica de fora.

**Erros**

| Tipo | Quando |
|---|---|
| `TENAVU-ERRORS:INVALID_COMPOSITE` | o valor não é a resposta de um composite |
