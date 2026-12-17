import type { Lang } from "../i18n";
import type { Sign } from "../lib/mark";
import { AUDIT } from "./snippets/audit";
import { BOM_SNIPPETS } from "./snippets/bom";
import { BREAKER } from "./snippets/breaker";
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
  /** The title of its pages names it, instead of "tenavu". */
  titled?: boolean;
  /** What the menu says under the name. */
  version: Text;
  /** One line for the home of the docs. */
  what: Text;
  groups: { name: Text; pages: { slug: string; name: Text }[] }[];
  /** What each {{directive}} of the Markdown becomes. */
  snippets: Snippets;
}

const RELEASED: Text = { en: "1.0.0", pt: "1.0.0" };
const START: Text = { en: "Start", pt: "Começar" };
const HOW_TO: Text = { en: "How to", pt: "Como fazer" };
const REFERENCE: Text = { en: "Reference", pt: "Referência" };
const page = (slug: string, en: string, pt: string) => ({ slug, name: { en, pt } });

/** The menu of each product. A page is in content/docs/<language>/<product>/<slug>.md, in both languages. */
export const PRODUCTS: Product[] = [
  {
    key: "errors",
    sign: "errors",
    version: RELEASED,
    what: { en: "The right error answer for the client.", pt: "Uma resposta de erro certa para o cliente." },
    groups: [
      {
        name: START,
        pages: [
          page("index", "Overview", "Visão geral"),
          page("first-application", "Your first handled failure", "O primeiro erro tratado"),
          page("existing-application", "Add it to your application", "Colocar na sua aplicação"),
        ],
      },
      {
        name: HOW_TO,
        pages: [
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
          page("operations", "Operations", "Operações"),
          page("error-table", "The error table", "A tabela de erros"),
          page("answer-and-event", "The answer and the event", "A resposta e o evento"),
          page("how-it-decides", "How a failure is decided", "Como a resposta é escolhida"),
          page("limits", "Limits", "Limites"),
        ],
      },
    ],
    snippets: ERRORS,
  },
  {
    key: "logger",
    sign: "log",
    version: RELEASED,
    what: { en: "One log line for each event, with the id.", pt: "Uma linha de log para cada evento, com o ID." },
    groups: [
      {
        name: START,
        pages: [
          page("index", "Overview", "Visão geral"),
          page("first-events", "Your first events", "Os primeiros eventos"),
          page("install", "Add it to your application", "Colocar na sua aplicação"),
        ],
      },
      {
        name: HOW_TO,
        pages: [
          page("find-a-call", "Find a call or an order", "Achar uma chamada ou um pedido"),
          page("automatic-events", "Log without changing your flows", "Registrar sem mudar os flows"),
          page("outbound-calls", "Log a call to another system", "Registrar a chamada a outro sistema"),
          page("protect-your-data", "Hide your own fields", "Esconder os seus campos"),
          page("change-a-level", "Change the level of one kind of event", "Mudar o nível de um tipo de evento"),
          page("debug-one-request", "See more of one request", "Ver mais de uma chamada"),
          page("send-the-events", "Send the events somewhere else", "Levar os eventos a outra ferramenta"),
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
    version: RELEASED,
    what: { en: "Who did what, and when.", pt: "Quem fez o quê, e quando." },
    groups: [
      {
        name: START,
        pages: [
          page("index", "Overview", "Visão geral"),
          page("first-line", "Your first audit line", "A primeira linha de auditoria"),
          page("install", "Add it to your application", "Colocar na sua aplicação"),
        ],
      },
      {
        name: HOW_TO,
        pages: [
          page("find-a-line", "Find who did something", "Achar quem fez alguma coisa"),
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
    key: "circuit-breaker",
    sign: "breaker",
    version: { en: "2.1.1", pt: "2.1.1" },
    what: { en: "Stops calling a system that keeps failing.", pt: "Para de chamar um sistema que continua falhando." },
    groups: [
      {
        name: START,
        pages: [page("index", "Overview", "Visão geral"), page("install", "Add it to your application", "Colocar na sua aplicação")],
      },
      {
        name: HOW_TO,
        pages: [
          page("when-open", "Answer when the circuit is open", "Responder com o circuito aberto"),
          page("numbers", "Choose the numbers", "Escolher os números"),
        ],
      },
      {
        name: REFERENCE,
        pages: [page("parameters", "Parameters", "Parâmetros"), page("limits", "Limits", "Limites")],
      },
    ],
    snippets: BREAKER,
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

/** What is the same for the connectors. The home of the docs and the limits of each one lead to it. */
export const CONNECTORS: Product = {
  key: "connectors",
  name: { en: "The connectors", pt: "Os conectores" },
  version: RELEASED,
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
/** The BOMs and the parent (SW-451): three POMs on Maven Central, so no connector and no sign. */
export const BOMS: Product = {
  key: "bom",
  titled: true,
  name: { en: "BOMs and parent", pt: "BOMs e parent" },
  version: { en: "On Maven Central", pt: "No Maven Central" },
  what: {
    en: "The versions of the connectors and the plugins of your Mule application, in one place.",
    pt: "As versões dos conectores e os plugins da sua aplicação Mule, num lugar só.",
  },
  groups: [
    {
      name: START,
      pages: [
        page("index", "Overview", "Visão geral"),
        page("first-application", "Your first application on the parent", "A primeira aplicação no parent"),
        page("existing-application", "Add it to an application you have", "Colocar numa aplicação que você já tem"),
      ],
    },
    {
      name: HOW_TO,
      pages: [
        page("change-a-version", "Change a version", "Mudar uma versão"),
        page("repositories-and-settings", "Repositories and settings", "Repositórios e settings"),
        page("with-your-parent", "Use it with your company's parent", "Usar com o parent da sua empresa"),
        page("check-the-versions", "See which versions you get", "Ver quais versões você recebe"),
      ],
    },
    {
      name: REFERENCE,
      pages: [
        page("tenavu-bom", "tenavu-bom", "tenavu-bom"),
        page("tenavu-platform-bom", "tenavu-platform-bom", "tenavu-platform-bom"),
        page("tenavu-app-parent", "tenavu-app-parent", "tenavu-app-parent"),
        page("limits", "What we tested", "O que testamos"),
      ],
    },
  ],
  snippets: BOM_SNIPPETS,
};

export const GUIDES: Product[] = [...PRODUCTS, CONNECTORS, CONTRIBUTE, BOMS];

export const nameOf = (product: Product, lang: Lang) => product.name?.[lang] ?? `tenavu-${product.key}`;

/** The address of a page of the docs, without the language. */
export const docPath = (product: string, slug: string) => `/docs/${product}/${slug === "index" ? "" : `${slug}/`}`;
