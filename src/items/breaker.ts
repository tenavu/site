import type { Item } from "./item";

export const BREAKER: Item = {
  key: "circuit-breaker",
  name: "tenavu-circuit-breaker",
  product: "breaker",
  role: { en: "Stops calling a system that keeps failing.", pt: "Para de chamar um sistema que continua falhando." },
  version: "2.1.1",
  page: "/circuit-breaker/",
  docs: "/docs/circuit-breaker/",
  repo: "https://github.com/tenavu/tenavu-circuit-breaker",
  central: "https://central.sonatype.com/artifact/com.tenavu/tenavu-circuit-breaker-connector",
};
