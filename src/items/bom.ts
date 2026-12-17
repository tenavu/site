// The BOMs and the parent (SW-447): not a connector, so it is not in CONNECTORS. All three have the same version.
const CENTRAL = "https://central.sonatype.com/artifact/com.tenavu/";

export const BOM = {
  version: "1.1.1",
  repo: "https://github.com/tenavu/tenavu-bom",
  page: "/tools/bom/",
  artifacts: [
    { name: "tenavu-app-parent", central: `${CENTRAL}tenavu-app-parent` },
    { name: "tenavu-platform-bom", central: `${CENTRAL}tenavu-platform-bom` },
    { name: "tenavu-bom", central: `${CENTRAL}tenavu-bom` },
  ],
} as const;
