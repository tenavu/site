import type { Lang } from "../i18n";
import type { Sign } from "../lib/mark";
import { AUDIT } from "./snippets/audit";
import type { Snippets } from "./code";

type Text = Record<Lang, string>;
export interface Product {
  key: string;
  sign?: Sign;
  version: string;
  /** One line for the home of the docs. */
  what: Text;
  groups: { name: Text; pages: { slug: string; name: Text }[] }[];
  /** What each {{directive}} of the Markdown becomes. */
  snippets: Snippets;
}

const START: Text = { en: "Start", pt: "Começar" };
const HOW_TO: Text = { en: "How to", pt: "Como fazer" };
const REFERENCE: Text = { en: "Reference", pt: "Referência" };
const page = (slug: string, en: string, pt: string) => ({ slug, name: { en, pt } });

/** The menu of each product. A page is in content/docs/<language>/<product>/<slug>.md, in both languages. */
export const PRODUCTS: Product[] = [
  {
    key: "audit",
    sign: "audit",
    version: "1.0.0-SNAPSHOT",
    what: { en: "Who did what, and when.", pt: "Quem fez o quê, e quando." },
    groups: [
      {
        name: START,
        pages: [
          page("index", "Overview", "Visão geral"),
          page("first-line", "Your first audit line", "A primeira linha de auditoria"),
          page("install", "Add it to your application", "Colocar na sua aplicação"),
          page("cloudhub", "Read it on CloudHub", "Ler no CloudHub"),
        ],
      },
      {
        name: HOW_TO,
        pages: [
          page("three-outcomes", "Record the three outcomes", "Registrar os três resultados"),
          page("who-did-it", "Say who did it", "Dizer quem fez"),
          page("keep-the-lines", "Keep the lines", "Guardar as linhas"),
        ],
      },
      {
        name: REFERENCE,
        pages: [
          page("configuration", "Configuration", "Configuração"),
          page("the-line", "The audit line", "A linha de auditoria"),
          page("limits", "Limits", "Limites"),
        ],
      },
    ],
    snippets: AUDIT,
  },
];

/** The address of a page of the docs, without the language. */
export const docPath = (product: string, slug: string) => `/docs/${product}/${slug === "index" ? "" : `${slug}/`}`;
