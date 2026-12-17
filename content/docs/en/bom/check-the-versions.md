# See which versions you get

Maven can show you what it decided. Run both from the folder of your `pom.xml`.

## The pom Maven uses

```bash
mvn help:effective-pom
```

It prints your pom after the parent and the imports are applied. Look at the `dependencyManagement` block: each managed dependency is there with its version. A property you set in your pom appears already applied.

## The dependencies your application gets

```bash
mvn dependency:tree
```

It lists every dependency of the application, with the version that wins, and the ones that other dependencies bring.

## Before and after a change

Save the first output in a file before you change the pom, and run it again afterwards. Comparing the two shows exactly which versions moved. Do the same when you upgrade to a new version of the parent. What changed in each version is in [the releases of tenavu-bom](https://github.com/tenavu/tenavu-bom/releases).
