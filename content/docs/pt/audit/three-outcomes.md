# Registrar os três resultados

Uma auditoria que só tem o que deu certo não responde "quem tentou?". Registre a ação nos três lugares em que ela pode terminar.

## Escolha o resultado

| Resultado | Quando | No exemplo |
|---|---|---|
| `success` | A ação foi feita | O cartão foi autorizado |
| `denied` | Alguém disse não: faltou permissão, ou o pedido foi recusado | O cartão foi recusado |
| `failure` | Ela não foi feita, por outro motivo | O processador do cartão não respondeu |

O conector não adivinha o resultado. Você escreve, e qualquer outra palavra não gera linha.

**`denied` ou `failure`?** Use `denied` quando alguém recusou o pedido, e `failure` quando não foi possível fazer. Nas nossas APIs de teste, o cancelamento de um pedido que já foi enviado é um `failure`: o cliente podia pedir, mas era tarde. Escolha uma regra com o seu time e use em todas as APIs.

## Coloque um passo em cada lugar

Um `try` em volta da ação dá os três. Esta é a autorização de um cartão no exemplo, sem a chamada que fica dentro:

{{outcomes}}

- O primeiro passo só roda quando a chamada deu certo.
- `PAYMENT:DECLINED` é um tipo de erro desta aplicação. [Como criar um](../errors/your-own-errors.md).
- `ANY` é o último, para todo o resto.
- O `on-error-propagate` passa o erro adiante, então o seu error handler ainda responde ao cliente.

## Ele nunca derruba o seu flow

Quando uma linha não pode ser escrita, o flow segue, e o log tem um aviso que diz o motivo:

```text
tenavu-audit: no audit event written at <the step>: outcome is not success, failure or denied
```

Isso acontece quando o resultado é outra palavra, quando `action` ou `resourceType` está vazio, ou quando um deles tem um dado que precisa ser escondido, como um e-mail. O valor nunca aparece no aviso.

Procure `no audit event written` no log de vez em quando. Se aparecer, falta uma linha.

## Teste

A suíte do exemplo confere a auditoria de cada pagamento: a ação, o registro, o resultado e o cliente. [Ver os testes](https://github.com/tenavu/tenavu-examples/blob/main/src/test/munit/payments-test-suite.xml).
