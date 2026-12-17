# What we tested

## Tested

- **An application that takes only the parent from Maven Central,** with no repository in its `pom.xml` and an empty `settings.xml`, was built, deployed to CloudHub 2.0 (a trial organisation) and answered. It used version 1.1.0 of the parent. Version 1.1.1 only changed the value of `mule.product` (`MULE_CE` was wrong) and the documentation.
- **The example application** builds on this version of the parent, and its 22 MUnit tests pass on Mule Community Edition.
- **The template** builds on it too, and its 3 tests pass.
- **A property that changes a MuleSoft version** changes it in the pom Maven uses.
- **A property of a tenavu connector** does not reach an application that inherits the parent. That is why [Change a version](change-a-version.md) says to write the version on the dependency.
- **A script** checks that every version the two BOMs manage is on a public repository, without a credential.

## Not tested

- The Mule Enterprise settings: `mule.product` set to `MULE_EE`, the coverage report and an Enterprise repository.
- Opening an application on the parent in Anypoint Studio or Anypoint Code Builder.
- Moving an existing company application to the parent or to the import.
- The import of the platform BOM through a company parent, built from end to end. We read the pom Maven uses, and did not build it.
