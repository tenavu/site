# tenavu-platform-bom

It imports [tenavu-bom](tenavu-bom.md) and adds the versions of the connectors, modules and MUnit artifacts of MuleSoft, from public repositories, that a Mule 4.9 application uses. It is the file to import when you keep your own parent.

## What it manages

Four groups of artifacts. The tables give the `groupId`, the artifact, the property that holds the version and the version.

### MuleSoft connectors

{{open-table}}

### Connectors that may need Mule Enterprise

The POM keeps these apart because they may need an Enterprise runtime or licence to run. The platform BOM only manages their version. What each one needs is for [MuleSoft's documentation](https://docs.mulesoft.com/) to say.

{{maybe-ee-table}}

### Modules

{{modules-table}}

### MUnit

Managed with scope `test`, so they do not go into the package of your application.

{{munit-table}}

## The repositories it declares

The artifacts above are not all on Maven Central. The BOM declares the repositories of MuleSoft and of Anypoint Exchange:

{{repositories}}

Maven reads them when your pom inherits [tenavu-app-parent](tenavu-app-parent.md), which inherits this BOM. When you import the BOM, the repositories do not come with it, so declare them in your own `pom.xml`.

## Use it

Import it, then declare the repositories above, and write your dependencies with no version:

{{import-platform}}

[Use it with your company's parent](with-your-parent.md) has the whole setup.
