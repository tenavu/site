# tenavu site: project context

The website and the usage documentation of the tenavu family, for Mule developers: an Astro static site in English and Portuguese.

## Technology

Stack: Astro, TypeScript, GitHub Actions, Cloudflare
Standards: none
Delivery: A live (`tenavu.com`, Cloudflare Workers static assets, deployed by the job `deploy` of GitHub Actions on every merge into `main`)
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
- Deliver and verify: the merge deploys. Wait for the job `deploy` on the merge commit: it checks that production has that commit. Then open the changed pages at `https://tenavu.com` in both languages. Until the owner finishes the first setup of `docs/deploy.md`, the job `deploy` fails and nothing is published. To go back: a revert pull request, or the owner rolls back in the dashboard

## Rules for this repository

- This repository owns how to use the connectors and the skills. The architecture, the specs and what was verified stay in the repository of each one; a page links to them and does not repeat them. It also owns `contribute/`: what the connectors share, where a change starts and how to test it.
- Every page exists in both languages and says the same. English is at the root and Portuguese under `/pt/`.
- Never invent. A page says only what the connector's repository, tenavu-examples, tenavu-tests or a recorded run shows. What was not tested is listed as not tested.
- The code in a page comes from a file in `examples/` or a recording, through a snippet. A short fragment that is in neither may be written by hand, and then the page does not say that it is in the example.
- When a page names a setting of Anypoint Platform, it links to MuleSoft's own documentation and says only how the connector fits.
- The connectors run on any Mule 4, but most teams use CloudHub 2.0, so the site's focus is CloudHub: the docs are not split by platform, and they never teach a setting or a step that works only on Mule Community Edition. A specific test that ran on Community Edition may be cited, saying clearly that it ran there. Deploying an application is MuleSoft's: link its documentation and say only what the connector asks for.
- The look comes from signwright: the board scenes are drawn with `@brunosouzas/signwright/iso` in `src/drawings/board.ts`, and the colours of the products are its `iso` tokens. Each item of the family (name, role, version, links) has one file in `src/items/`, which the home, the catalogues, its page and the docs menu read.
- Pages are short, with one goal each, in plain words.
- A pull request runs with no secret and deploys nothing. The Cloudflare token is in the environment `production`, which accepts only `main`: it can change every Worker of the account. The job that has it runs no code of this repository and takes only `dist` from the build.
- The site is never connected to Cloudflare by its Git integration (Workers Builds): the deploy is in the CI.
- Never put an organisation id, the host of a deployed application, an e-mail or a credential in a page or a recording.
- `overrides.css-what` in `package.json` holds the patched release (three advisories) while `svgo`, which `astro` brings, and its `css-select` 6 still ask for `css-what` 7. Check on each `astro` bump and remove it when, without it, `npm ls css-what --all` shows only 8.1.0 or later.
