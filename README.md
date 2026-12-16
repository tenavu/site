# tenavu site

The website and the documentation of [tenavu](https://github.com/tenavu), the open-source connectors for Mule 4. It is made for `tenavu.com`, in English at the root and in Portuguese under `/pt/`.

Today it has the docs of the three connectors (tenavu-errors, tenavu-logger and tenavu-audit) and of the skills for Claude Code. It also has the home, the catalogue of the connectors and a page for each one, the story of a 401 that becomes a 502, a page about the project and who makes it, the privacy page and the font licences, a page with four ways to start, a page about the example application and what its tests check, the page of the skills, the catalogue of the tools and the page of Secure Properties, a blog page that lists the Mule articles of brunosouzas.com, the pages that are the same for the three connectors, and the pages for people who want to change a connector, with the contract explained.

## Run it

You need Node 22.23.4 or later. The checks run on the one in `.nvmrc`.

```bash
npm ci
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | writes the site to `dist/` |
| `npm run check` | checks the types |
| `npm test` | checks the links and the two languages. Build first |

## Change a page

Each page of the docs is a Markdown file in both languages, with the same name:

- `content/docs/en/<product>/<page>.md`
- `content/docs/pt/<product>/<page>.md`

`npm test` fails when one of them is missing, or when their headings, code, tables or links are not the same. It cannot tell if the translation is right: read it.

To add a page, write the two files and put the page in the menu, in [`src/docs/products.ts`](src/docs/products.ts).

The other pages are in `src/pages/[...lang]/`, each with its text in both languages in the same file. `npm run check` fails when a text is missing in one of them.

The scenes on the circuit board are in `src/drawings/board.ts`, drawn with the isometric pieces of [signwright](https://www.npmjs.com/package/@brunosouzas/signwright) (`@brunosouzas/signwright/iso`). The drawing of the layers page, which follows the scroll, is in `src/drawings/orders.ts` and shown by `src/components/Story.astro`. What they quote is checked against the recordings at build time. Each item of the family has one file in `src/items/`; the blog's articles are in `src/items/blog.ts`, with their covers in `public/blog/`.

## The code in the pages

A line such as `{{denied}}` is replaced by code from [tenavu-examples](https://github.com/tenavu/tenavu-examples), so that the docs show what really runs. A few come from tenavu-errors and [tenavu-tests](https://github.com/tenavu/tenavu-tests). Each product has its list in `src/docs/snippets/`.

The files are copied to `examples/`, with the commit of each repository in its `COMMIT`. To take a newer version:

```bash
npm run sync-example -- <repository> <commit>
```

The build fails when the code that a page shows is no longer there, or when the example has a test that its page does not list. [`recordings/`](recordings/README.md) has what really ran, and where.

## Publish

Every pull request runs the checks on GitHub Actions. After the first setup of [`docs/deploy.md`](docs/deploy.md), a merge into `main` publishes: GitHub Actions runs the same checks, builds the site and sends the files to Cloudflare. The same file says how to go back.

## Licence

Apache-2.0. tenavu is not affiliated with or endorsed by Salesforce or MuleSoft.
