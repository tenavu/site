# Repositories and settings

**Short answer:** when your application inherits [tenavu-app-parent](tenavu-app-parent.md), you configure nothing. No `settings.xml` entry and no `<repositories>` block in your pom.

## Where each thing comes from

| What Maven downloads | From | Who tells Maven |
|---|---|---|
| The parent and the BOMs (`com.tenavu`) | Maven Central | Maven itself: Central is its default repository |
| The tenavu connectors | Maven Central | Maven itself |
| The connectors, modules and MUnit of MuleSoft | The repositories of MuleSoft and of Anypoint Exchange | The parent declares them, and your application inherits them |
| The Mule Maven Plugin and the MUnit plugin | The plugin repository of MuleSoft | The parent declares it, and your application inherits it |

The [tenavu-platform-bom](tenavu-platform-bom.md#the-repositories-it-declares) page lists the repositories with their addresses.

We checked this: the [template](https://github.com/tenavu/tenavu-app-template) was built with an empty `settings.xml` and an empty local repository, and Maven downloaded everything it needed. We ran `mvn package` with the tests skipped.

## If you import the platform BOM instead of inheriting the parent

An import brings versions, and no repositories. Declare the MuleSoft repositories, and the plugin repository, in your own pom, as [Use it with your company's parent](with-your-parent.md#import-the-platform-bom) shows. Maven Central still needs nothing.

## If your company has a repository manager

Many companies send every download through a repository manager, such as Nexus or Artifactory, with a mirror in `settings.xml`:

{{mirror}}

A mirror of `*` takes every request, including the ones for the repositories that the parent declares. So the manager must serve Maven Central and the MuleSoft repositories, as proxies or as groups. When it does not, the build fails with a dependency or plugin that cannot be resolved, and the message names the repository that Maven asked. Ask whoever runs the manager to add that repository. [Maven's guide to mirrors](https://maven.apache.org/guides/mini/guide-mirror-settings.html) explains the options, including `mirrorOf` for only some repositories.

A proxy for the network of your company is another part of `settings.xml`: see [Maven's guide to proxies](https://maven.apache.org/guides/mini/guide-proxies.html).

## When something needs a credential

The artifacts that tenavu manages from public repositories need none. The Mule Enterprise repository does: its `server` goes in `settings.xml`, never in a pom. [Mule Enterprise](with-your-parent.md#mule-enterprise) shows how.

## Check what Maven will use

To see the repositories your build gets from the parent:

```bash
mvn help:effective-pom
```

Search the output for `<repository>` and `<pluginRepository>`. To see what a clean build downloads, use a new local repository once:

```bash
mvn -Dmaven.repo.local=/tmp/clean-repo clean verify
```

## What we did not test

- A build through a repository manager. The behaviour above is Maven's, and we did not run one.
- The Mule Enterprise repository, which needs your company's credential.
