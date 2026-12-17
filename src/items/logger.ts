import type { Item } from "./item";

export const LOGGER: Item = {
  key: "logger",
  name: "tenavu-logger",
  product: "logger",
  role: { en: "One log line for each event, with the id.", pt: "Uma linha de log para cada evento, com o ID." },
  version: "1.0.0",
  page: "/logger/",
  docs: "/docs/logger/",
  repo: "https://github.com/tenavu/tenavu-logger",
  central: "https://central.sonatype.com/artifact/com.tenavu/tenavu-logger-connector",
};
