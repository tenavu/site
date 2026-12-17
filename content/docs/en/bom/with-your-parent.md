# Use it with your company's parent

Many companies keep their own parent POM, with their repositories, their plugins and their rules. There are two ways to add the tenavu versions without giving that up.

## Let your parent inherit ours

If the company parent is yours to change, make it inherit the tenavu parent:

{{company-parent-pom}}

The applications keep their parent as it is, and now get every version:

{{company-parent}}

This is the simplest way. The versions, the plugins and the properties of the tenavu parent reach every application of the company, and the company parent can override any of them, except the versions of the tenavu connectors: for those, write the version on the dependency, or in the `dependencyManagement` of the company parent.

## Import the platform BOM

If your parent cannot change, import the platform BOM in the `pom.xml` of the application:

{{import-platform}}

An import brings the managed versions, and no properties, repositories or plugins. The artifacts of MuleSoft are not all on Maven Central, so your pom also declares the repositories:

{{repositories}}

And the one of the plugins, if your parent does not have it:

{{plugin-repository}}

The Mule Maven Plugin and the MUnit plugin are also yours to declare, since an import does not bring them.

## Mule Enterprise

The defaults of the tenavu parent are for Mule Community Edition and public repositories. A company with Mule Enterprise sets its own values in the company parent.

The edition of the runtime that MUnit starts, and the coverage report ([MUnit's documentation](https://docs.mulesoft.com/munit/latest/) has the rest):

{{ee-properties}}

The repository of the Enterprise artifacts. Its address is your company's:

{{ee-repository}}

The credential stays out of the POMs, in the `settings.xml` of the machine or of the pipeline, in a `server` with the same `id` as the repository:

{{ee-server}}

A profile in `settings.xml` that sets `mule.product` wins over every POM. tenavu does not publish the Enterprise artifacts, and none of this was tested on a Mule Enterprise runtime.
