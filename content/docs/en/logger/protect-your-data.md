# Hide your own fields

With no configuration, the connector hides card numbers, passwords, tokens and other known formats. For the names that only your company uses, write a policy.

## Write the policy

Create this file. The path has to be exactly this one:

{{policy}}

Leave out the `extends` line if you do not have [a policy of the company](#one-policy-for-the-whole-company). When the file that it names is missing, the application does not deploy.

| Action | The log has | Use it for |
|---|---|---|
| `redact`, when you write none | `[REDACTED]` | most fields |
| `remove` | nothing: the field is not there | texts that nobody needs |
| `hash` | `hmac:7892a01a…`, always the same for the same value | following a customer without saying who it is |

A name matches in any level of the JSON. Capital letters, `_`, `-` and `.` do not matter. To hide a field in one place only, write `path` and not `name`. This is not in the example:

```yaml
fields:
  - { path: "content.customer.nickname", class: personal }
  - { path: "content.items[].email", class: personal }
```

`[]` is every item of a list. Keep the quotes, and write each name exactly as it is in the JSON: in a path, capital letters matter.

A file with a mistake stops the deployment. The log also says which policy was loaded, or that none was found.

## See it work

This is what the client sent, and what the example wrote:

{{masked}}

`tenavu.masked_fields` lists what was hidden, so you can tell a hidden field from one that never came.

## One policy for the whole company

Your company publishes one file, and each application extends it. The example has it inside, so that you can read it:

{{acme}}

In a real company this file is in a jar, at this same path, and each application adds the jar as a dependency. An application can add rules, and it cannot remove the protection of cards, passwords and tokens.

For a list of names alone, use a pack. This one is not in the example. It goes in `tenavu/packs/acme-retail.yaml`, and its name needs a `-`:

```yaml
tenavu_pack: 1
name: acme-retail
names:
  personal: [nickname, loyaltyId]
```

Then write `packs: [acme-retail]` in the policy. The connector brings one pack, `uk`.

## The key of the hash

`hash` needs the property `tenavu.policy.hash_key`. It is a secret: on CloudHub, give it in the Properties tab, as a [protected property](https://docs.mulesoft.com/cloudhub-2/ch2-protect-app-props). Without it, the value is written as `[REDACTED]`.

## Only what you list

For an application with very sensitive data, turn it around with `tenavu.policy.mode=strict`. Then only the fields of `allow` can be read, and everything else is hidden. `allow` takes names, such as `orderId`, or paths, such as `content.orderId`.

## What can pass

Masking knows formats and names. It is not a guarantee:

- a secret under a name that nobody listed, such as `newPassword`
- personal data in a free text, such as a message or a note
- a card number next to other digits

Log the fields that you need, and not the whole payload. [Limits](limits.md) has the complete list.
