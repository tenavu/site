# Your first application on the parent

This is the smallest `pom.xml` that builds a Mule application on the parent. It has the HTTP connector, the tenavu logger and MUnit, and none of its dependencies has a version.

{{minimal-pom}}

## What each part does

- **`<parent>`** gives the versions and the plugins. The empty `<relativePath/>` makes Maven look for the parent on Maven Central, by its coordinates, and not in the folder above.
- **`<packaging>mule-application</packaging>`** makes the project a Mule application. The Mule Maven Plugin, which the parent manages, builds it.
- **`<classifier>mule-plugin</classifier>`** goes on every connector and module. The versions are managed with that classifier, so a dependency without it does not find its version.
- **The MUnit dependencies** have no scope here: the parent manages them with scope `test`.

## What the project also needs

- **A `mule-artifact.json` in the root of the project.** The Mule Maven Plugin and the MUnit plugin switch on only when the file is there. Without it, a project with this packaging does not build.
- **Maven 3.9 and Java 17.** The parent accepts only Maven 3.9, because the Mule Maven Plugin does not run on 3.10.

## Build it

You do not need to configure Maven first: no `settings.xml` entry and no `<repositories>` block. [Repositories and settings](repositories-and-settings.md) explains where Maven downloads from, and what to do behind a company repository manager.

```bash
mvn clean verify
```

MUnit starts a Mule Community Edition runtime by default (the property `mule.product`), and the build needs only public repositories.

## If you use Mule Enterprise

The defaults are for Community Edition. To have MUnit start an Enterprise runtime, set these two in your pom and declare your company's Enterprise repository, as [Use it with your company's parent](with-your-parent.md#mule-enterprise) shows:

{{ee-properties}}

## Where this pom comes from

It is written for this page, with the dependencies of the template. The template builds on this parent and its tests pass. This exact file was not built on its own.

## Start from a project that works

[tenavu-app-template](https://github.com/tenavu/tenavu-app-template) is a small API with a health check, the tenavu logger and errors, and tests. It builds on this parent with no version on any dependency.
