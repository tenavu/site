import { SNAPSHOT, type Item } from "./item";

export const AUDIT: Item = {
  key: "audit",
  name: "tenavu-audit",
  product: "audit",
  role: { en: "Who did what, and when.", pt: "Quem fez o quê, e quando." },
  version: SNAPSHOT,
  page: "/audit/",
  docs: "/docs/audit/",
  repo: "https://github.com/tenavu/tenavu-audit",
};
