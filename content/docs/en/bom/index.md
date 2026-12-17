# The versions of your Mule application, in one place

A Mule application has dozens of dependencies: connectors, modules, plugins and MUnit. In Maven, each one carries a version. Two applications of the same team soon use two versions of the HTTP connector, and nobody can say which one is right.

Maven can keep the versions in one place:

- A **BOM** (bill of materials) is a `pom.xml` whose only job is to hold a list of versions. Your project imports it, and a dependency with no `<version>` takes the one in the list. In the XML, the list is the `dependencyManagement` block.
- A **parent** is a `pom.xml` that yours inherits. It brings everything a BOM brings, and the plugins and settings as well.

The same dependency, before and after:

{{before}}

{{after}}

## Three files

tenavu publishes three, with the same version number. Each one has everything of the one above it in the table, and adds its own.

{{stack}}

## Where to start

- **New to Maven, or to Mule on Maven:** read this page, then [your first application on the parent](first-application.md). Nothing else needs configuring: [repositories and settings](repositories-and-settings.md) says why.
- **You run the platform of a company:** read [use it with your company's parent](with-your-parent.md), [repositories and settings](repositories-and-settings.md) and the three reference pages, then [check the versions](check-the-versions.md).

## Which one to use

- **You are starting an application:** use the parent. [Your first application on the parent](first-application.md) has a complete `pom.xml`, and [tenavu-app-template](https://github.com/tenavu/tenavu-app-template) is a small API that already uses it.
- **You have an application:** [add it to your pom.xml](existing-application.md).
- **Your company has its own parent:** [import the platform BOM, or let your parent inherit ours](with-your-parent.md).
- **You only want the tenavu connectors:** import [tenavu-bom](tenavu-bom.md).

## Where they are

{{central}}

## What they do not do

- **They download nothing.** Managing a version only says which one to use. Your application gets the dependencies it declares.
- **They deploy nothing.** The pipeline chooses how and where the application is deployed.
- **They are not Mule Enterprise.** The defaults are Mule Community Edition and public repositories. A company with Mule Enterprise [sets its own values in its own parent](with-your-parent.md#mule-enterprise).
