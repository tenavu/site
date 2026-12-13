import type { Lang } from "../i18n";
import type { Sign } from "../lib/mark";
import { AUDIT } from "./snippets/audit";
import { ERRORS } from "./snippets/errors";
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
const EXPLANATION: Text = { en: "Explanation", pt: "Entender" };
const page = (slug: string, en: string, pt: string) => ({ slug, name: { en, pt } });

/** The menu of each product. A page is in content/docs/<language>/<product>/<slug>.md, in both languages. */
export const PRODUCTS: Product[] = [
  {
    key: "errors",
    sign: "errors",
    version: "1.0.0-SNAPSHOT",
    what: { en: "The right error answer for the client.", pt: "Uma resposta de erro certa para o cliente." },
    groups: [
      {
        name: START,
        pages: [
          page("index", "Overview", "Visão geral"),
          page("first-application", "Your first handled failure", "O primeiro erro tratado"),
          page("cloudhub", "Deploy to CloudHub 2.0", "Publicar no CloudHub 2.0"),
        ],
      },
      {
        name: HOW_TO,
        pages: [
          page("existing-application", "Add it to an existing application", "Em uma aplicação que já existe"),
          page("your-own-errors", "Define your own errors", "Criar os seus erros"),
          page("another-api", "Pass up another API's error", "Repassar o erro de outra API"),
          page("with-logger", "Use it with tenavu-logger", "Usar com o tenavu-logger"),
          page("shipped-handler", "Import the ready handler", "Importar o handler pronto"),
          page("salesforce-composite", "Read a Salesforce composite", "Ler um composite do Salesforce"),
          page("test-it", "Test your error handling", "Testar o tratamento de erros"),
        ],
      },
      {
        name: REFERENCE,
        pages: [
          page("configuration", "Configuration", "Configuração"),
          page("error-table", "The error table", "A tabela de erros"),
          page("operations", "Operations", "Operações"),
          page("answer-and-event", "The answer and the event", "A resposta e o evento"),
          page("limits", "Limits", "Limites"),
        ],
      },
      { name: EXPLANATION, pages: [page("how-it-decides", "How a failure is decided", "Como a resposta é escolhida")] },
    ],
    snippets: ERRORS,
  },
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
