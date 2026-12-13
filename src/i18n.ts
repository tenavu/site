export type Lang = "en" | "pt";
export const LANGS: Lang[] = ["en", "pt"];

/** The address of a page. English is at the root, Portuguese under /pt/ (ADR-010). */
export const url = (lang: Lang, path: string) => `${lang === "pt" ? "/pt" : ""}${path}`;

export const UI = {
  en: {
    html: "en",
    main: "Main",
    docs: "Docs",
    add: "Add it to my application",
    language: "EN: read in English",
    footer: [
      "Open source, by Bruno Souza. Connectors and tools under the Apache-2.0 licence, skills under MIT.",
      "Version 1.0.0 of the connectors is not out yet. What exists today is <code>1.0.0-SNAPSHOT</code>, to try.",
      "tenavu is not a product of Salesforce or MuleSoft. Mule and MuleSoft are trademarks of Salesforce, Inc.",
    ],
    all: "All documentation",
    docsOf: (name: string) => `${name} documentation`,
    pagesOf: (name: string) => `All pages of ${name}`,
    next: "Next",
    before: "Before",
    turn: "Next and previous page",
    toc: "On this page",
    copy: "Copy",
    copied: "Copied",
    selected: "Selected",
    copyCode: "Copy this code",
    files: "Files of the example",
    cloudhubLog: "the application's log on CloudHub",
    copyFile: (path: string) => `Copy the code for ${path}`,
    docsLead: "Choose what you use.",
    docsSearch: "The documentation of tenavu: open-source connectors for Mule 4, and skills for Claude Code.",
  },
  pt: {
    html: "pt-BR",
    main: "Principal",
    docs: "Docs",
    add: "Colocar na minha aplicação",
    language: "PT: ler em português",
    footer: [
      "Código aberto, por Bruno Souza. Conectores e ferramentas com licença Apache-2.0, skills com MIT.",
      "A versão 1.0.0 dos conectores ainda não saiu. O que existe hoje é o <code>1.0.0-SNAPSHOT</code>, para testar.",
      "O tenavu não é um produto da Salesforce nem da MuleSoft. Mule e MuleSoft são marcas da Salesforce, Inc.",
    ],
    all: "Todas as docs",
    docsOf: (name: string) => `Docs de ${name}`,
    pagesOf: (name: string) => `Todas as páginas de ${name}`,
    next: "Próxima",
    before: "Anterior",
    turn: "Próxima página e anterior",
    toc: "Nesta página",
    copy: "Copiar",
    copied: "Copiado",
    selected: "Selecionado",
    copyCode: "Copiar este código",
    files: "Arquivos do exemplo",
    cloudhubLog: "o log da aplicação no CloudHub",
    copyFile: (path: string) => `Copiar o código de ${path}`,
    docsLead: "Escolha o que você usa.",
    docsSearch: "A documentação do tenavu: conectores de código aberto para o Mule 4 e skills para o Claude Code.",
  },
} as const;
