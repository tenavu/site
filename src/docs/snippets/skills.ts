import profile from "../../../recordings/skills-profile.yaml?raw";
import request from "../../../recordings/skills-request.md?raw";
import type { Lang } from "../../i18n";
import { type Snippets, prose } from "../code";

/** The request to copy. It has the same lines as the request of the session. */
export const TEMPLATE: Record<Lang, string> = {
  en: `Implement [the endpoint or the flow].

Requirements: [the file]
Contract: [the spec file, or "it does not exist yet"]
Our rules: engineering/profile.yaml
Who calls it: [who it is, and if it sends again when it fails]
What it calls: [the system, what it takes, and if it accepts a repeated call]
Out of scope: [what another team or another part already does]
Done when: [the build command] passes and every requirement has a test`,
  pt: `Implemente [o endpoint ou o flow].

Requisitos: [o arquivo]
Contrato: [o arquivo da especificação, ou "ainda não existe"]
Nossas regras: engineering/profile.yaml
Quem chama: [quem é, e se repete a chamada quando falha]
O que ele chama: [o sistema, o que ele recebe, e se aceita chamada repetida]
Fora do escopo: [o que outro time ou outra peça já faz]
Pronto quando: [o comando do build] passa e todo requisito tem teste`,
};

export const SKILLS: Snippets = {
  template: (l) => prose(l, l === "pt" ? "O seu pedido ao Claude Code" : "Your request to Claude Code", TEMPLATE[l]),
  request: (l) => prose(l, l === "pt" ? "O pedido da sessão" : "The request of the session", request.trim()),
  profile: (l) => prose(l, "engineering/profile.yaml", profile.trim()),
};
