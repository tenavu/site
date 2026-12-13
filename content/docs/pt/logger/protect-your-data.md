# Esconder os seus campos

Sem nenhuma configuração, o conector esconde números de cartão, senhas, tokens e outros formatos conhecidos. Para os nomes que só a sua empresa usa, escreva uma política.

## Escreva a política

Crie este arquivo. O caminho precisa ser exatamente este:

{{policy}}

Tire a linha `extends` se você não tem [uma política da empresa](#uma-politica-para-a-empresa-toda). Quando falta o arquivo que ela nomeia, a aplicação não sobe.

| Ação | O que o log tem | Use para |
|---|---|---|
| `redact`, quando você não escreve nenhuma | `[REDACTED]` | a maioria dos campos |
| `remove` | nada: o campo não aparece | textos de que ninguém precisa |
| `hash` | `hmac:7892a01a…`, sempre igual para o mesmo valor | seguir um cliente sem dizer quem ele é |

Um nome vale em qualquer nível do JSON. Letras maiúsculas, `_`, `-` e `.` não fazem diferença. Para esconder um campo em um lugar só, escreva `path`, e não `name`. Isto não está no exemplo:

```yaml
fields:
  - { path: "content.customer.nickname", class: personal }
  - { path: "content.items[].email", class: personal }
```

`[]` é cada item de uma lista. Mantenha as aspas, e escreva cada nome exatamente como está no JSON: em um caminho, letras maiúsculas fazem diferença.

Um arquivo com erro impede a aplicação de subir. O log também diz qual política foi carregada, ou que nenhuma foi encontrada.

## Veja funcionando

Isto é o que o cliente enviou e o que o exemplo escreveu:

{{masked}}

O `tenavu.masked_fields` lista o que foi escondido. Assim você separa um campo escondido de um que nunca veio.

## Uma política para a empresa toda

A sua empresa publica um arquivo, e cada aplicação estende esse arquivo. O exemplo traz um dentro dele, para você poder ler:

{{acme}}

Em uma empresa de verdade, este arquivo fica em um jar, neste mesmo caminho, e cada aplicação adiciona o jar como dependência. Uma aplicação pode acrescentar regras, mas não pode tirar a proteção de cartões, senhas e tokens.

Para uma lista só de nomes, use um pack. Este não está no exemplo. Ele fica em `tenavu/packs/acme-retail.yaml`, e o nome dele precisa de um `-`:

```yaml
tenavu_pack: 1
name: acme-retail
names:
  personal: [nickname, loyaltyId]
```

Depois escreva `packs: [acme-retail]` na política. O conector traz um pack, o `uk`.

## A chave do hash

O `hash` precisa da propriedade `tenavu.policy.hash_key`. Ela é um segredo: no CloudHub, informe na aba Properties, como [propriedade protegida](https://docs.mulesoft.com/cloudhub-2/ch2-protect-app-props). Sem ela, o valor é escrito como `[REDACTED]`.

## Só o que você listar

Para uma aplicação com dados muito sensíveis, inverta com `tenavu.policy.mode=strict`. Aí só os campos de `allow` podem ser lidos, e todo o resto é escondido. O `allow` aceita nomes, como `orderId`, ou caminhos, como `content.orderId`.

## O que pode passar

A máscara conhece formatos e nomes. Ela não é uma garantia:

- um segredo com um nome que ninguém listou, como `newPassword`
- um dado pessoal em texto livre, como uma mensagem ou uma observação
- um número de cartão ao lado de outros dígitos

Registre os campos de que você precisa, e não o payload inteiro. [Limites](limits.md) tem a lista completa.
