# Instalar as skills

Os plugins ficam em um repositório público no GitHub, o `tenavu/tenavu-skills`. O Claude Code chama um repositório assim de *marketplace*. Você adiciona o marketplace uma vez, e só depois os plugins do tenavu aparecem na busca.

## O que você precisa

- O Claude Code: no terminal, no aplicativo do Claude (aba Code) ou no VS Code.
- O que o seu projeto Mule já usa para o build: o JDK (17, do Mule 4.6 em diante), o Maven 3.9 e acesso aos repositórios Maven. Sem isso o agente escreve o código, mas não roda os testes.

Use o Maven 3.9. O 3.10 quebra os plugins Maven do Mule.

## No terminal

```bash
claude plugin marketplace add tenavu/tenavu-skills
claude plugin install api-first@tenavu --scope user
claude plugin install api-contracts@tenavu --scope user
claude plugin install integration-patterns@tenavu --scope user
claude plugin install resilience-patterns@tenavu --scope user
claude plugin install engineering-profile@tenavu --scope user
claude plugin install mule-engineering@tenavu --scope user
```

O `--scope` diz onde os plugins valem:

| Scope | Vale para |
|---|---|
| `user` | Todos os seus projetos |
| `project` | Este projeto, e fica gravado nas configurações do repositório |
| `local` | Este projeto, só no seu computador |

Depois, abra o Claude Code de novo ou rode `/reload-plugins` dentro dele.

## Dentro do Claude Code

Os mesmos passos, sem sair da conversa. Desde a versão 2.1.339, o Claude Code instala com o scope `user` e não pergunta. Uma versão mais antiga abre uma tela em que você escolhe o scope. Para outro scope, use os comandos do [terminal](#no-terminal).

```text
/plugin marketplace add tenavu/tenavu-skills
/plugin install api-first@tenavu
/plugin install api-contracts@tenavu
/plugin install integration-patterns@tenavu
/plugin install resilience-patterns@tenavu
/plugin install engineering-profile@tenavu
/plugin install mule-engineering@tenavu
```

## No aplicativo do Claude, aba Code

1. Adicione o marketplace uma vez, pelo terminal: `claude plugin marketplace add tenavu/tenavu-skills`. Se o terminal não achar o `claude`, [instale o Claude Code](https://code.claude.com/docs/en/setup) antes.
2. Clique em **+** ao lado da caixa de texto e em **Add plugins** (ou **Plugins > Browse plugins**). Escolha um plugin do tenavu e o scope.
3. Para ligar, desligar ou remover, use **Plugins > Manage plugins**.

As sessões do aplicativo na nuvem não recebem um plugin instalado no seu computador, nem um definido no `.claude/settings.json` do projeto. Para elas, adicione os plugins à sua conta no [claude.ai](https://claude.ai/customize/plugins).

## No VS Code

1. Digite `/plugins` no painel do Claude Code.
2. Na aba **Marketplaces**, adicione `tenavu/tenavu-skills`.
3. Instale cada plugin.

O terminal, o aplicativo e o VS Code leem as mesmas configurações. Um plugin instalado com scope `user` em um deles aparece nos outros.

## Para o time inteiro

Coloque isto no `.claude/settings.json` do projeto:

```json
{
  "extraKnownMarketplaces": {
    "tenavu": {
      "source": { "source": "github", "repo": "tenavu/tenavu-skills" }
    }
  },
  "enabledPlugins": {
    "api-first@tenavu": true,
    "api-contracts@tenavu": true,
    "integration-patterns@tenavu": true,
    "resilience-patterns@tenavu": true,
    "engineering-profile@tenavu": true,
    "mule-engineering@tenavu": true
  }
}
```

Quem abrir o projeto e confiar na pasta já tem o marketplace. Cada pessoa ainda instala os plugins uma vez, com `--scope project`.

## Conferir

```bash
claude plugin list
```

Os seis devem aparecer. Dentro do Claude Code, digite `/` e procure `/api-first:api-first-implementation`.

Se uma skill não entrar sozinha, chame pelo nome completo, como `/mule-engineering:munit`.

## Atualizar e remover

```bash
claude plugin marketplace update tenavu
claude plugin update mule-engineering@tenavu
claude plugin uninstall mule-engineering@tenavu
```

O primeiro comando lê as versões novas, e o segundo atualiza um plugin. Depois, abra o Claude Code de novo ou rode `/reload-plugins`. Para um plugin instalado no projeto, acrescente `--scope project`. O que mudou em cada versão está no [CHANGELOG](https://github.com/tenavu/tenavu-skills/blob/main/CHANGELOG.md).

## Na documentação do Claude Code

[Instalar plugins](https://code.claude.com/docs/en/plugins/install) explica as telas, os scopes e as configurações.
