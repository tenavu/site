# tenavu-app-parent

It inherits [tenavu-platform-bom](tenavu-platform-bom.md), so it has every version of the other two, and adds what a Mule application needs to build: the plugins and the settings. It is the file to use when you start an application.

## What it adds

### Properties

These are the main ones. It also sets the source encoding to UTF-8.

{{parent-properties}}

### Plugins

It manages the version of each plugin. The Mule Maven Plugin and the MUnit plugin are managed here and switched on in the next section.

{{parent-plugins}}

## When the plugins run

Only a Mule application has a `mule-artifact.json`. The parent turns on the Mule Maven Plugin and the MUnit plugin when the file is in the project, and not before. A project with `pom` packaging, such as a company parent, builds without them, and that is what lets a company parent inherit from it. A project with `mule-application` packaging and no `mule-artifact.json` does not build.

## What it does not have

- **A deployment.** The pipeline deploys the version you built. A change to a deployment setting does not need a new version of your application.
- **Mule Enterprise.** The defaults are for Community Edition, with public repositories only. See [your company's parent](with-your-parent.md#mule-enterprise).

## What your application inherits too

Like any parent, it passes down its `url`, `licenses`, `developers` and `scm`. Declare your own when you publish the application: the inherited `url` has the artifact name added at the end, and points nowhere.

## Use it

{{parent-block}}

[Your first application on the parent](first-application.md) has a complete `pom.xml`.
