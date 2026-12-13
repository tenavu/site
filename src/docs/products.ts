import type { Lang } from "../i18n";
import type { Sign } from "../lib/mark";
import { AUDIT } from "./snippets/audit";
import { ERRORS } from "./snippets/errors";
import { LOGGER } from "./snippets/logger";
import { SKILLS } from "./snippets/skills";
import type { Snippets } from "./code";

type Text = Record<Lang, string>;
export interface Product {
  key: string;
  /** What the pages call it, when it is not tenavu-<key>. */
  name?: Text;
  sign?: Sign;
  /** What the menu says under the name. */
  version: Text;
  /** One line for the home of the docs. */
  what: Text;
  groups: { name: Text; pages: { slug: string; name: Text }[] }[];
  /** What each {{directive}} of the Markdown becomes. */
  snippets: Snippets;
}

const SNAPSHOT: Text = { en: "1.0.0-SNAPSHOT", pt: "1.0.0-SNAPSHOT" };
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
    version: SNAPSHOT,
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
    key: "logger",
    sign: "log",
    version: SNAPSHOT,
    what: { en: "One log line for each event, with the id.", pt: "Uma linha de log para cada evento, com o ID." },
    groups: [
      {
        name: START,
        pages: [
          page("index", "Overview", "Visão geral"),
          page("first-events", "Your first events", "Os primeiros eventos"),
          page("install", "Add it to your application", "Colocar na sua aplicação"),
          page("cloudhub", "Read it on CloudHub", "Ler no CloudHub"),
        ],
      },
      {
        name: HOW_TO,
        pages: [
          page("send-the-events", "Send the events somewhere else", "Levar os eventos a outra ferramenta"),
          page("outbound-calls", "Log a call to another system", "Registrar a chamada a outro sistema"),
          page("automatic-events", "Log without changing your flows", "Registrar sem mudar os flows"),
          page("protect-your-data", "Hide your own fields", "Esconder os seus campos"),
          page("follow-a-record", "Follow one order", "Seguir um pedido"),
          page("debug-one-request", "See more of one request", "Ver mais de uma chamada"),
        ],
      },
      {
        name: REFERENCE,
        pages: [
          page("configuration", "Configuration", "Configuração"),
          page("operations", "Operations", "Operações"),
          page("the-event", "The event", "O evento"),
          page("limits", "Limits", "Limites"),
        ],
      },
    ],
    snippets: LOGGER,
  },
  {
    key: "audit",
    sign: "audit",
    version: SNAPSHOT,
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
  {
    key: "skills",
    version: { en: "For Claude Code", pt: "Para o Claude Code" },
    what: { en: "Claude Code, from the requirement to the test.", pt: "O Claude Code, do requisito ao teste." },
    groups: [
      { name: START, pages: [page("index", "Overview", "Visão geral"), page("install", "Install", "Instalar")] },
      {
        name: HOW_TO,
        pages: [
          page("the-request", "Write a good request", "Escrever um bom pedido"),
          page("your-rules", "Use your own rules", "Usar as suas regras"),
        ],
      },
    ],
    snippets: SKILLS,
  },
];

/** What is the same for the three connectors. The home of the docs and the limits of each one lead to it. */
export const CONNECTORS: Product = {
  key: "connectors",
  name: { en: "The three connectors", pt: "Os três conectores" },
  version: SNAPSHOT,
  what: { en: "What to look at when something is missing, the time they add, and how to remove one.", pt: "O que olhar quando falta alguma coisa, o tempo que eles somam e como remover um." },
  groups: [
    {
      name: HOW_TO,
      pages: [
        page("index", "When something is missing", "Quando falta alguma coisa"),
        page("time", "The time they add", "O tempo que eles somam"),
        page("remove", "Remove a connector", "Remover um conector"),
      ],
    },
  ],
  snippets: {},
};

/** The pages for people who change a connector. The menu, the home of the docs and the footer lead to them. */
export const CONTRIBUTE: Product = {
  key: "contribute",
  name: { en: "Contributing", pt: "Contribuição" },
  version: { en: "To change a connector", pt: "Para mudar um conector" },
  what: { en: "How to change a connector, what each field of the contract means, and how to test it.", pt: "Como mudar um conector, o que significa cada campo do contrato, e como testar." },
  groups: [
    {
      name: START,
      pages: [
        page("index", "Change a connector", "Mudar um conector"),
        page("contract", "The contract", "O contrato"),
        page("tests", "Test with whole applications", "Testar com aplicações inteiras"),
      ],
    },
  ],
  snippets: {},
};

/** Everything that has pages in content/docs. */
export const GUIDES: Product[] = [...PRODUCTS, CONNECTORS, CONTRIBUTE];

export const nameOf = (product: Product, lang: Lang) => product.name?.[lang] ?? `tenavu-${product.key}`;

/** The address of a page of the docs, without the language. */
export const docPath = (product: string, slug: string) => `/docs/${product}/${slug === "index" ? "" : `${slug}/`}`;
