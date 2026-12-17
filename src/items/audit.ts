import type { Item } from "./item";

export const AUDIT: Item = {
  key: "audit",
  name: "tenavu-audit",
  product: "audit",
  role: { en: "Who did what, and when.", pt: "Quem fez o quê, e quando." },
  version: "1.0.0",
  page: "/audit/",
  docs: "/docs/audit/",
  repo: "https://github.com/tenavu/tenavu-audit",
  central: "https://central.sonatype.com/artifact/com.tenavu/tenavu-audit-connector",
};
