import { SNAPSHOT, type Item } from "./item";

export const LOGGER: Item = {
  key: "logger",
  name: "tenavu-logger",
  product: "logger",
  role: { en: "One log line for each event, with the id.", pt: "Uma linha de log para cada evento, com o ID." },
  version: SNAPSHOT,
  page: "/logger/",
  docs: "/docs/logger/",
  repo: "https://github.com/tenavu/tenavu-logger",
};
