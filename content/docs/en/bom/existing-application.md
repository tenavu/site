# Add it to an application you have

What you do depends on the `<parent>` of your `pom.xml` today.

## Your pom has no parent

Add the parent, then take the `<version>` off the dependencies it manages:

{{parent-block}}

The managed dependencies are listed in the reference pages of [tenavu-bom](tenavu-bom.md) and [tenavu-platform-bom](tenavu-platform-bom.md). Keep the version of everything else. A project has one parent only.

## Your pom already has a parent

A project cannot have two. You have two ways:

- **Your parent inherits ours,** if it is yours to change. See [the company's parent](with-your-parent.md).
- **You import the platform BOM** in your own `pom.xml`. An import brings the managed versions, with their scopes and classifiers, and no properties, repositories or plugins, so those stay as they are. See [the import](with-your-parent.md#import-the-platform-bom).

## Move one dependency at a time

A `<version>` written on a dependency always wins over the managed one. So you can take versions off one by one, and the build keeps working in between.

Before you start, save the pom Maven uses today, and compare it with the one you get afterwards. [See which versions you get](check-the-versions.md) shows how.

## What we tested

We tested the parent on the example application and on the template. We did not migrate an existing company application.
