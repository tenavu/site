# Install the skills

The plugins live in a public repository on GitHub, `tenavu/tenavu-skills`. Claude Code calls such a repository a *marketplace*. You add the marketplace once, and only then do the tenavu plugins show up in the search.

## What you need

- Claude Code: in the terminal, in the Claude app (the Code tab) or in VS Code.
- What your Mule project already uses to build: the JDK (17, from Mule 4.6 on), Maven 3.9 and access to the Maven repositories. Without them the agent writes the code, but does not run the tests.

Use Maven 3.9. Maven 3.10 breaks Mule's Maven plugins.

## In the terminal

```bash
claude plugin marketplace add tenavu/tenavu-skills
claude plugin install api-first@tenavu --scope user
claude plugin install api-contracts@tenavu --scope user
claude plugin install integration-patterns@tenavu --scope user
claude plugin install resilience-patterns@tenavu --scope user
claude plugin install engineering-profile@tenavu --scope user
claude plugin install mule-engineering@tenavu --scope user
```

The `--scope` says where the plugins work:

| Scope | Works in |
|---|---|
| `user` | All your projects |
| `project` | This project, and it is saved in the repository's settings |
| `local` | This project, only on your computer |

Then open Claude Code again, or run `/reload-plugins` inside it.

## Inside Claude Code

The same steps, without leaving the conversation. Since version 2.1.339, Claude Code installs with the `user` scope and does not ask. An older version opens a screen where you choose the scope. For another scope, use the commands [in the terminal](#in-the-terminal).

```text
/plugin marketplace add tenavu/tenavu-skills
/plugin install api-first@tenavu
/plugin install api-contracts@tenavu
/plugin install integration-patterns@tenavu
/plugin install resilience-patterns@tenavu
/plugin install engineering-profile@tenavu
/plugin install mule-engineering@tenavu
```

## In the Claude app, the Code tab

1. Add the marketplace once, from the terminal: `claude plugin marketplace add tenavu/tenavu-skills`. If the terminal does not find `claude`, [install Claude Code](https://code.claude.com/docs/en/setup) first.
2. Click **+** next to the text box, then **Add plugins** (or **Plugins > Browse plugins**). Choose a tenavu plugin and the scope.
3. To turn on, turn off or remove, use **Plugins > Manage plugins**.

The cloud sessions of the app do not get a plugin installed on your computer, or one set in the project's `.claude/settings.json`. For them, add the plugins to your account in [claude.ai](https://claude.ai/customize/plugins).

## In VS Code

1. Type `/plugins` in the Claude Code panel.
2. In the **Marketplaces** tab, add `tenavu/tenavu-skills`.
3. Install each plugin.

The terminal, the app and VS Code read the same settings. A plugin installed with the `user` scope in one of them shows up in the others.

## For the whole team

Put this in the project's `.claude/settings.json`:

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

Whoever opens the project and trusts the folder already has the marketplace. Each person still installs the plugins once, with `--scope project`.

## Check

```bash
claude plugin list
```

All six should be there. Inside Claude Code, type `/` and look for `/api-first:api-first-implementation`.

If a skill does not come in by itself, call it by its full name, such as `/mule-engineering:munit`.

## Update and remove

```bash
claude plugin marketplace update tenavu
claude plugin update mule-engineering@tenavu
claude plugin uninstall mule-engineering@tenavu
```

The first command reads the new versions, and the second updates one plugin. Then open Claude Code again, or run `/reload-plugins`. For a plugin installed in the project, add `--scope project`. What changed in each version is in the [CHANGELOG](https://github.com/tenavu/tenavu-skills/blob/main/CHANGELOG.md).

## In the Claude Code documentation

[Install plugins](https://code.claude.com/docs/en/plugins/install) explains the screens, the scopes and the settings.
