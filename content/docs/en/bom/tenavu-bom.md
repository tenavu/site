# tenavu-bom

The smallest of the three. It manages the versions of the four tenavu connectors, and nothing else: no repository, no plugin and no setting for your build. The connectors are on Maven Central, which Maven already uses.

## What it manages

{{bom-table}}

The property of each version is inside this BOM. Changing it in your own pom does not move the version, as [Change a version](change-a-version.md) explains.

## Use it

Import it in your `pom.xml`:

{{import-bom}}

Then write the dependency of each connector you use, with no version:

{{logger-dependency}}

The classifier `mule-plugin` goes on every connector, because the versions are managed with it.

## Where it is

{{central}}
