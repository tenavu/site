# tenavu site: project context

The website and the usage documentation of the tenavu family, for Mule developers: an Astro static site in English and Portuguese.

## Technology

Stack: Astro, TypeScript, GitHub Actions, Cloudflare
Standards: none
Delivery: A live (`tenavu.com`, Cloudflare Workers static assets, deployed by Workers Builds on every merge into `main`)
Integration branch: `main`
Data: none
Spec: none: every change takes the small path
Tracker: Linear brunosouzas, team SW, label site
Approver: brunosouzas
Docs: README.md, AGENTS.md, docs/, content/docs/; external: brain vault 10-personal/projects/mulesoft/tenavu/
Article: none

- Build: `npm ci && npm run build` (Node in `.nvmrc`)
- Test: `npm run check`, then `npm run build && npm test`
- Run locally: `npm run dev`
- Deliver and verify: the merge deploys. Wait for the check of Workers Builds on the merge commit, then open the changed pages at `https://tenavu.com` in both languages. Until the owner finishes the first setup of `docs/deploy.md`, a merge delivers nothing. To go back: a revert pull request, or the owner rolls back in the dashboard

## Rules for this repository

- This repository owns how to use the connectors and the skills. The architecture, the specs and what was verified stay in the repository of each one; a page links to them and does not repeat them.
- Every page exists in both languages and says the same. English is at the root and Portuguese under `/pt/`.
- Never invent. A page says only what the connector's repository, tenavu-examples, tenavu-tests or a recorded run shows. What was not tested is listed as not tested.
- The code in a page comes from a file in `examples/` or a recording, through a snippet. A short fragment that is in neither may be written by hand, and then the page does not say that it is in the example.
- When a page names a setting of Anypoint Platform, it links to MuleSoft's own documentation and says only how the connector fits.
- CloudHub 2.0 comes first. Mule Community Edition is a note.
- Pages are short, with one goal each, in plain words.
- Pull requests run only on GitHub Actions, with no secret. Cloudflare builds only `main`: its token can change every Worker of the account, so it never runs code that was not approved.
- Never put an organisation id, the host of a deployed application, an e-mail or a credential in a page or a recording.
