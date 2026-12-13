# Change a connector

Read this if you want to fix a connector, or add something to it. To use one, you do not need any of this.

Each connector is a Java project of its own on GitHub. They are open source, under the Apache-2.0 licence.

## Where your change belongs

| You want to change | Start in |
|---|---|
| One connector only, such as a bug | [tenavu-logger](https://github.com/tenavu/tenavu-logger), [tenavu-errors](https://github.com/tenavu/tenavu-errors) or [tenavu-audit](https://github.com/tenavu/tenavu-audit) |
| The name of a field, a rule that hides data, or the format of the error answer | [tenavu-contract](https://github.com/tenavu/tenavu-contract), and then the connectors |
| A page of this site | [site](https://github.com/tenavu/site) |

For something new, or a change in how it works, open an issue first and wait for an answer. This way you do not build something that will not be merged.

> Did a secret or a card number get through where the contract says it is hidden? Do not open an issue or a pull request. [Report it in private](https://github.com/tenavu/.github/blob/main/SECURITY.md).

## What a change in the contract reaches

[The contract](https://github.com/tenavu/tenavu-contract/blob/main/docs/contract.md) is a document, with schemas and test data. It says what the three connectors have in common:

| Part of the contract | Who follows it |
|---|---|
| 1. The log event | The three |
| 2. How data is hidden | tenavu-logger, all of it. The other two, what works with no configuration: secrets, cards, e-mails, IBANs, phones and IP addresses |
| 3. The error answer | tenavu-errors. tenavu-logger, what the log says about that answer |
| 4. The audit line | tenavu-audit |

The order is always this one:

1. Change the contract, in a pull request of its own, and wait for its merge.
2. Nothing changes in the connectors yet. Each one has a copy of the contract, from one commit.
3. In each connector that follows that part, a pull request takes the new copy and changes the code. The steps are in its `docs/architecture.md`: the links are [below](#where-things-are-in-the-code).

So two connectors can follow different commits for a while.

Three things also connect them, in the code:

- **The code that hides data is copied.** The original is in tenavu-logger. A fix there has to go to the other two.
- **tenavu-logger reads a variable that tenavu-errors leaves:** `tenavuErrorStatus`. The contract has this name: a change starts there.
- **A handler of tenavu-errors calls tenavu-logger.** The file `errors-with-logger.xml` uses the operation `log`. If you change that operation, [test the two together](tests.md).

## Where things are in the code

The three have the same folders:

| Folder | What it has |
|---|---|
| `src/main/java` | The code. Start with the class whose name ends in `Operations`: it has what you see in Studio |
| `src/main/resources` | Files that go inside the connector |
| `src/test/java` | Tests of the Java code. Almost all run without Mule |
| `src/test/munit` | Tests in a Mule runtime |
| `src/test/resources/contract` | The copy of the contract. A script updates it: do not edit it by hand |
| `openspec/specs` | What the connector must do |
| `docs` | How it is made, and its limits |

What each class does is in the repository of each one: [tenavu-logger](https://github.com/tenavu/tenavu-logger/blob/main/docs/architecture.md), [tenavu-errors](https://github.com/tenavu/tenavu-errors/blob/main/docs/architecture.md) and [tenavu-audit](https://github.com/tenavu/tenavu-audit/blob/main/docs/architecture.md).

## Test it

You need Java 17 and Maven 3.9. No licence and no password: the build runs on Mule Community Edition. In the folder of the connector:

```bash
mvn clean verify
```

The same build runs on your pull request, with a few more checks. Then [test it with whole applications](tests.md), if the change affects how an application starts, or two connectors together.

A change in the contract needs more than a green build. The tests do not see a rule that changed only in the text. The contract itself has no Maven: its README has [the command that checks it](https://github.com/tenavu/tenavu-contract#checking-the-repository).

## Send it

[How to contribute](https://github.com/tenavu/.github/blob/main/CONTRIBUTING.md) has the rules. The main ones:

- One change in each pull request, with its tests.
- Sign off each commit, with `git commit -s`: it says that you may send this code.
- Write the code, the commits and the pull request in English.
- If a user has to know about the change, the docs of this site change too, in English and Portuguese.
