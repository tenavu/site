# Use your own rules

Most skills have a file with their rules, the `rules.md`, and each rule there has an ID, such as `MERR-3` or `MUNIT-5`. With the ID, you change a rule without copying or editing the skill. When the skill is updated, your rules still apply.

## Who wins

| Layer | Where it is | What it has |
|---|---|---|
| 1. The tenavu skills | In the plugin | The public practices |
| 2. Your company's pack | `engineering/packs/<name>/pack.yaml` | The company's standards, the same in every project |
| 3. The project | `engineering/profile.yaml` | What only this project decides |

A lower layer in the table beats the ones above it. With no file at all, the skills follow the names that the project already uses.

## Start with the project

Create `engineering/profile.yaml` at the root of the project. This is the one of our session, with one new rule and one changed.

{{profile}}

| Part | What it does |
|---|---|
| `naming` | Says how to name flows, files and variables |
| `add` | Creates a rule of yours. Use your own prefix in the ID, such as `ACME-` |
| `override` | Changes a rule that exists, by its ID: the text, the `class` below, or both |
| `disable` | Turns a rule off. The reason is required |

To turn a rule off:

```yaml
rules:
  disable:
    LAYOUT-2: "the company's project template has its own folders"
```

## Apply, propose or ask

Each rule also says how the agent acts. You can change that with `class`.

| `class` | The agent |
|---|---|
| `auto` | Applies it |
| `propose` | Recommends it, says the cost, and applies it if you agree or if the request already asks for it |
| `ask` | Stops and asks first |

```yaml
rules:
  override:
    BUILD-1:
      class: auto
      why: "every build here already uses Maven 3.9 and Java 17"
```

## The same rules in many projects

1. Create a private repository with a `pack.yaml` at its root. It has the same parts as the profile, with a version and without `extends`:

```yaml
apiVersion: tenavu/v1
kind: RulesPack
name: acme-mule
version: 1.0.0
rules:
  add:
    - id: ACME-LOG-1
      text: "Every new endpoint flow logs one line on entry and one on exit."
      why: "The support team looks for both lines."
      check: "each new endpoint flow has two loggers"
```

2. Tag that version, `v1.0.0`, and bring the pack into each project:

```bash
git submodule add https://github.com/your-company/acme-mule-rules.git engineering/packs/acme-mule
git -C engineering/packs/acme-mule checkout v1.0.0
git add .gitmodules engineering/packs/acme-mule
```

3. Point to it in `engineering/profile.yaml`:

```yaml
apiVersion: tenavu/v1
kind: EngineeringProfile
name: catalog-team
extends:
  - engineering/packs/acme-mule
```

Commit the profile and the pack together: the project now records the version of the rules. Whoever clones the project also needs the pack: `git submodule update --init`. Each project moves to a new version when it wants to. The complete format is in the [README of the skills](https://github.com/tenavu/tenavu-skills#your-own-layer-rules-agents-and-process).

## What nobody turns off

Four rules are the floor, and no file changes them:

- test data is made up, never real;
- no password in the code;
- every endpoint declares its security;
- no whole body and no personal data in the log, at `INFO` or above.

If a rule of yours tries to, the agent refuses, says so in the report, and goes on with the rest.

## Where to find the ID of a rule

Ask the agent: "which rules apply in this project?". Or read the `rules.md` files in the [repository](https://github.com/tenavu/tenavu-skills/tree/main/plugins).

The two pattern plugins have no `rules.md`. Each pattern there says when to use it and when not to.
