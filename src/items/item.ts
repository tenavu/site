// One file per item of the family (SW-441): what the home, the catalogues, the item's page and the docs menu show.
import type { Lang } from "../i18n";

export type Text = Record<Lang, string>;
export type Product = "logger" | "errors" | "audit" | "breaker";

export interface Item {
  key: string;
  /** What the pages call it. */
  name: string;
  /** The connector's module on the board, when it has one. */
  product?: Product;
  /** One line: what it does for you. */
  role: Text;
  version: string;
  /** Its page on this site, without the language. */
  page: string;
  /** Its documentation, without the language. */
  docs: string;
  repo: string;
  /** Its page on Maven Central, when it is published there. */
  central?: string;
}
