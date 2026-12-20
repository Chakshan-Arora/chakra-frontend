<div align="center">

# Chakra Frontend

The Next.js editor of Chakra, the content management system of [iitr.ac.in](https://www.iitr.ac.in).

[![Licence: Apache-2.0](https://img.shields.io/badge/licence-Apache--2.0-blue)](LICENSE)
[![Frontend quality](https://github.com/IMGIITRoorkee/chakra-frontend/actions/workflows/frontend-quality.yml/badge.svg?branch=staging)](https://github.com/IMGIITRoorkee/chakra-frontend/actions/workflows/frontend-quality.yml?query=branch%3Astaging)
[![MergeFest 2026: taking part](https://img.shields.io/badge/MergeFest%202026-taking%20part-orange)](CONTRIBUTING.md#taking-part-in-mergefest)

</div>

## What this is

Chakra is the content management system behind the IIT Roorkee website. This repo is the editor: people who look after a department's or a centre's pages log in, build each page out of fixed UI components, preview it at desktop, tablet and phone widths, and publish it.
The editor talks only to the chakra-backend API, which stores pages, checks permissions and has chakra-core turn each page into the static HTML served on iitr.ac.in.

```mermaid
flowchart LR
    frontend["chakra-frontend<br/>Next.js editor"] -->|page tree| backend["chakra-backend<br/>Django API"]
    backend -->|page XML| core["chakra-core<br/>Scala transpiler"]
    core -->|static HTML| site["iitr.ac.in<br/>published pages"]
    library["chakra-library<br/>CSS, JS, header, footer"] -.->|loaded by| site
    docker["chakra-docker<br/>runs the stack"] -.-> frontend & backend & core

    classDef current fill:#f59e0b,stroke:#b45309,stroke-width:3px,color:#1f2937
    class frontend current
```

## Features

**Dashboard** (`/home/<folder>/`)

- One sidebar entry per site you can edit, and that site's folder tree with every page, its status (draft or published) and actions: copy the live link, edit, preview, duplicate (where allowed) and manage.
- Add a page (optionally from a template), a folder or a static folder.
- Publish All: republish every page in a folder, optionally with drafts and the menu items.

**Page editor** (`/edit/<page>/`)

- The Page Index lists the page's sections and components. Drag to reorder them (the tree only accepts moves the page layout allows) and delete them with a confirmation.
- Add New Section with one of six container layouts (full width, half width, 60/40, 40/60, 80/20 and 20/80).
- A form for each component: text with a small Markdown editor, links and buttons, images and galleries, cards, lists, tabs, accordions, sliders and carousels, title bars, iframes, tables (which can be linked to a Google Sheet), and lists filled from the institute's data (faculty, students, alumni and notices).
- Publish, Restore (back to the published version) and Convert to Hindi from the bar above the form. Hindi pages show the English text next to each description.

**Preview** (`/preview/<page>/`)

- The page as the transpiler renders it, at desktop width or at real tablet (768 x 1024) and phone (390 x 844) viewports, with Publish one click away.

**Manage a page** (`/manage/<page>/`)

- Short URLs, title, description and search keywords, the footer the page uses, uploaded files and images, the page's maintainers and its activity log, and deleting the page.

**Menu editor** (`/menu/`)

- Edit a site's menu: the main menu tabs (add, rename, reorder, hide, delete) and the items under each tab.

**For admins and Josh users**

- Grant and manage permissions on folders and pages (Chakra admins).
- A file manager for static sites (Josh users): upload files or a zip, create folders, rename, cut, copy, paste, download, edit a file's content and request a subdomain.
- Approve or reject subdomain and short URL requests (configuration admins).

<table>
  <tr>
    <td width="50%"><img src="docs/images/dashboard.png" alt="Dashboard: the folder tree of a site, with page status and actions"></td>
    <td width="50%"><img src="docs/images/edit-page.png" alt="Page editor: the Page Index on the left and the form of the selected Description on the right"></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/images/preview-phone.png" alt="Preview of a page at phone width"></td>
  </tr>
</table>

<sub>Screenshots taken with the mocked API from <code>e2e/mockApi.js</code>; the page content is made up.</sub>

## Quick start

To run the whole stack (frontend, backend, transpiler, database and the rest), use **[chakra-docker](https://github.com/IMGIITRoorkee/chakra-docker#readme)**.

To work on this repo alone, you need Node.js (the version in [`.nvmrc`](.nvmrc)) and Yarn 1:

```bash
git clone https://github.com/IMGIITRoorkee/chakra-frontend.git
cd chakra-frontend
yarn install --frozen-lockfile
cp stencil.env.local .env.local   # then fill in the values
yarn dev                          # http://localhost:3000
```

The editor reads these settings from `.env.local` ([`stencil.env.local`](stencil.env.local) lists them):

| Variable | What it is |
| --- | --- |
| `PROXY` | `host:port` of a running chakra-backend, for example `localhost:8000`. Next.js forwards every request under `/api/` to it. |
| `NEXT_PUBLIC_CHANNELI_URL` | The Channel i server used for OAuth login. |
| `NEXT_PUBLIC_CLIENT_ID` | The OAuth client id of your Channel i app. |
| `NEXT_PUBLIC_OAUTH_REDIRECT_URI` | Where Channel i sends you back after login; it must match the app's settings. |

Without a backend you can still run the end-to-end tests, which mock the API (see [Development](#development)).

## Project structure

| Path | What it is |
| --- | --- |
| [`pages/`](pages) | Next.js routes: login, dashboard, edit, preview, manage, menu, permissions, file manager and short URL / subdomain admin |
| [`src/components/`](src/components) | UI, one folder per area (`Edit`, `Home`, `Manage`, `MenuEditor`, `Permissions`, `Filemanager`, `Confman`, `Preview`, `common`) |
| [`src/components/Edit/ChakraComponents/`](src/components/Edit/ChakraComponents) | The form for each page component, and `config.js`, which says which components each container accepts |
| [`src/hooks/`](src/hooks), [`src/utils/`](src/utils) | Shared hooks (toasts, publishing) and helpers (API client, auth settings) |
| [`redux/`](redux) | Store, actions and reducers |
| [`urls.js`](urls.js) | Every backend endpoint the editor calls |
| [`layouts/`](layouts), [`styles/`](styles) | Page layouts, colours, fonts and shared styles |
| [`public/`](public) | Icons and images |
| [`e2e/`](e2e) | Playwright tests and the mocked API they use |
| [`scripts/`](scripts) | Helpers to build and run the app in Docker |
| [`.github/`](.github) | CI workflows and the comment and PR description checks |
| `next.config.js`, `playwright.config.js`, `stencil.env.local` | Next.js settings (including the `/api/` proxy), test settings, and the list of environment variables |

### Saving on the edit page

Every save on the edit page (Save Item, Save and add, tree drag and delete, Add Section) goes through `setPageJson` in `redux/actions/Edit`, which tracks in-flight saves as `editSave.pending`. The counter lives outside `state.edit` because the edit forms reset their fields whenever `state.edit` changes. While a save is in flight the page is covered by `src/components/common/Loader`, so nothing else can be clicked. If the page has a `Table` linked to a Google Sheet, the loader says it is loading table links, because the backend fetches each linked sheet before it answers.

### Editing a site's menu

The Menu Editor (`src/components/MenuEditor`) saves the whole menu of a site on every change. Choose `Main menu tabs` as the parent node to add, rename, reorder, hide or delete the tabs of the menu bar, or choose a tab to edit the items under it. A saved menu reaches the site only when its pages are published again, with `Publish All` and `Publish menu items` on the home page. The Hindi menu is a separate entry (`Hindi/<site>`) and does not follow changes to the English one.

## Development

CI ([`frontend-quality.yml`](.github/workflows/frontend-quality.yml)) runs these on every pull request. Run them before you push:

```bash
yarn install --frozen-lockfile

# Comment style
git ls-files '*.js' '*.jsx' '*.sh' '*.yml' | xargs python3 .github/scripts/comment_lint.py

# Lint (warnings are counted, errors fail)
yarn lint

# Production build
yarn build

# End-to-end tests against the mocked API (starts `yarn start` on port 3000)
npx playwright install --with-deps chromium
yarn build
yarn test:e2e

# Copy-paste detection
npx --yes jscpd@4 . --pattern "**/*.{js,jsx}" \
  --ignore "**/node_modules/**,**/.next/**,**/public/**" \
  --min-lines 10 --min-tokens 70 --threshold 7.5 --reporters console
```

Locally, `yarn test:e2e` reuses a server already running on port 3000, so stop `yarn dev` first or it will test the dev server. The PR description needs `## Summary` and `## Test plan` sections.

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md). To take part in MergeFest, read [Taking part in MergeFest](CONTRIBUTING.md#taking-part-in-mergefest); to work on an issue, comment `/claim` on it to be assigned. Pull requests go to the `staging` branch.

## Related repos

| Repo | What it does |
| --- | --- |
| [chakra-frontend](https://github.com/IMGIITRoorkee/chakra-frontend) | This repo: the Next.js editor where pages are built |
| [chakra-backend](https://github.com/IMGIITRoorkee/chakra-backend) | Django API that stores pages, permissions and files, and publishes |
| [chakra-core](https://github.com/IMGIITRoorkee/chakra-core) | Scala transpiler that turns page XML into static HTML |
| [chakra-library](https://github.com/IMGIITRoorkee/chakra-library) | CSS, JavaScript, header and footer that published pages load |
| [chakra-docker](https://github.com/IMGIITRoorkee/chakra-docker) | Docker setup that runs the whole stack |

## Licence

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE).

Copyright 2021 Information Management Group, IIT Roorkee
