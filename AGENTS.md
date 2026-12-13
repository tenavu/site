# tenavu site: project context

The website and the usage documentation of the tenavu family, for Mule developers: an Astro static site in English and Portuguese.

## Technology

Stack: Astro, TypeScript, GitHub Actions
Standards: none
Delivery: A live (`tenavu.com`, Cloudflare Workers static assets; not set up yet, so a merge delivers nothing)
Integration branch: `main`
Data: none
Spec: none: every change takes the small path
Tracker: Linear brunosouzas, team SW, label site
Approver: brunosouzas
Docs: README.md, AGENTS.md, content/docs/; external: brain vault 10-personal/projects/mulesoft/tenavu/
Article: none

- Build: `npm ci && npm run build` (Node in `.nvmrc`)
- Test: `npm run check`, then `npm run build && npm test`
- Run locally: `npm run dev`
- Deliver and verify: nothing is deployed yet. The first deploy waits until `COMING` in `src/docs/render.ts` is empty: the pages link to docs that are not here yet

## Rules for this repository

- This repository owns how to use the connectors and the skills. The architecture, the specs and what was verified stay in the repository of each one; a page links to them and does not repeat them.
- Every page exists in both languages and says the same. English is at the root and Portuguese under `/pt/`.
- Never invent. A page says only what the connector's repository, tenavu-examples, tenavu-tests or a recorded run shows. What was not tested is listed as not tested.
- The code in a page comes from a file in `examples/` or a recording, through a snippet. A short fragment that is in neither may be written by hand, and then the page does not say that it is in the example.
- When a page names a setting of Anypoint Platform, it links to MuleSoft's own documentation and says only how the connector fits.
- CloudHub 2.0 comes first. Mule Community Edition is a note.
- Pages are short, with one goal each, in plain words.
- Never put an organisation id, the host of a deployed application, an e-mail or a credential in a page or a recording.
