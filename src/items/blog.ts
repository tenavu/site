// The Mule articles of brunosouzas.com that the blog page lists (SW-441), picked by hand. The covers are copies of the
// articles' own, in public/blog/; a new article goes here with its cover.
import type { Text } from "./item";

export interface Article {
  slug: string;
  cover: string;
  date: string;
  title: Text;
  group: "integration" | "delivery";
}

export const ARTICLES: Article[] = [
  { slug: "integration-patterns-in-mulesoft", cover: "integration-patterns-card.svg", date: "2026-10-15", group: "integration", title: { en: "Integration patterns in Mule: you already use them, you just don't know their names", pt: "Padrões de integração no Mule: você já usa, só não sabe o nome" } },
  { slug: "circuit-breaker-in-mulesoft", cover: "circuit-breaker-card.svg", date: "2026-09-25", group: "integration", title: { en: "Circuit Breaker in MuleSoft: When Retry Makes Things Worse", pt: "Circuit breaker em MuleSoft: quando o retry piora as coisas" } },
  { slug: "lsp-in-mulesoft", cover: "lsp-card.svg", date: "2026-09-24", group: "integration", title: { en: "Liskov Substitution in MuleSoft: implementations that can replace each other", pt: "Substituição de Liskov em MuleSoft: implementações que se substituem" } },
  { slug: "isp-in-mulesoft", cover: "isp-card.svg", date: "2026-09-24", group: "integration", title: { en: "Interface Segregation in MuleSoft: an API for each consumer", pt: "Segregação de Interfaces em MuleSoft: uma API para cada consumidor" } },
  { slug: "dip-in-mulesoft", cover: "dip-card.svg", date: "2026-09-24", group: "integration", title: { en: "Dependency Inversion in MuleSoft: business flows that own their abstractions", pt: "Inversão de Dependência em MuleSoft: flows de negócio donos das suas abstrações" } },
  { slug: "srp-in-mulesoft", cover: "srp-card.svg", date: "2026-09-24", group: "integration", title: { en: "Single Responsibility in MuleSoft: one reason to change per flow", pt: "Responsabilidade Única em MuleSoft: um motivo de mudança por flow" } },
  { slug: "ocp-in-mulesoft", cover: "ocp-card.svg", date: "2026-09-24", group: "integration", title: { en: "Open/Closed in MuleSoft: extending without editing, and what it costs", pt: "Aberto/Fechado em MuleSoft: estender sem editar, e quanto isso custa" } },
  { slug: "solid-in-mulesoft", cover: "solid-intro-card.svg", date: "2026-09-24", group: "integration", title: { en: "SOLID in MuleSoft: what carries over from object-oriented design, and what doesn't", pt: "SOLID em MuleSoft: o que vem do design orientado a objetos e o que não se encaixa" } },
  { slug: "mulesoft-gitflow", cover: "gitflow-card.svg", date: "2026-09-24", group: "delivery", title: { en: "GitFlow for MuleSoft: branch rules a pipeline can act on", pt: "GitFlow para MuleSoft: regras de branch que o pipeline entende" } },
  { slug: "mulesoft-cloudhub-deploy-approvals", cover: "cloudhub-deploy-card.svg", date: "2026-09-24", group: "delivery", title: { en: "Deploying to CloudHub 2.0 from Azure Pipelines: build once, approve, verify", pt: "Deploy no CloudHub 2.0 a partir do Azure Pipelines: build único, aprovação e verificação" } },
  { slug: "mulesoft-maven-release", cover: "maven-release-card.svg", date: "2026-09-24", group: "delivery", title: { en: "Versioning Mule applications with the Maven release plugin in Azure Pipelines", pt: "Versionando aplicações Mule com o Maven release plugin no Azure Pipelines" } },
  { slug: "mulesoft-pipeline-templates", cover: "pipeline-templates-card.svg", date: "2026-09-24", group: "delivery", title: { en: "Azure Pipelines templates for MuleSoft: one delivery flow, many applications", pt: "Templates do Azure Pipelines para MuleSoft: um fluxo de entrega, muitas aplicações" } },
];
