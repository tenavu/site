# Change a version

How you change a version depends on who owns it.

## A MuleSoft connector, module or MUnit

When your pom inherits [the parent](tenavu-app-parent.md), set the property of that version in your own pom:

{{override-property}}

The property of each artifact is in the tables of [tenavu-platform-bom](tenavu-platform-bom.md). Most of them are named after the artifact, but not all. The property `munit.version`, for example, sets the version of the two MUnit artifacts and of the MUnit plugin.

If you import the platform BOM instead of inheriting the parent, a property does not reach the BOM. Write the version on the dependency, as below.

## A tenavu connector

Write the version on the dependency. The number below is only the one that exists today; write the one you need:

{{override-version}}

The property of a tenavu connector does not work in your pom. The tenavu connectors come through an import, and an import brings the managed versions and not properties. We set `tenavu.logger.version` to another number in an application that inherits the parent, and the pom Maven used kept the old one.

## After you change one

- **A version you write stays.** When you move to a new version of the parent, it does not change your version. Review these when you upgrade.
- **Check the result.** [See which versions you get](check-the-versions.md).
