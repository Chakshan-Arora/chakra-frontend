# Contributing

The frontend is the Chakra editor: the Next.js app where department and centre web teams build, preview and publish their pages on iitr.ac.in.
Most of its users aren't developers, so check your change the way someone editing their department's page for the first time would.
Chakra is built and maintained by IMG, IIT Roorkee, and this repo is taking part in MergeFest 2026, IMG's contribution event. If you're here for MergeFest, start with [Taking part in MergeFest](#taking-part-in-mergefest).

Chakra is five repos: the [editor](https://github.com/IMGIITRoorkee/chakra-frontend) (Next.js) (this repo), the [backend](https://github.com/IMGIITRoorkee/chakra-backend) (Django), the [transpiler](https://github.com/IMGIITRoorkee/chakra-core) (Scala) that builds pages from XML, the [component library](https://github.com/IMGIITRoorkee/chakra-library) (CSS and JavaScript every page loads), and the [Docker stack](https://github.com/IMGIITRoorkee/chakra-docker) that runs them together.

## Taking part in MergeFest

1. **Register** on <https://mergefest.channeli.in> with your GitHub username and your year. The bot only lets registered people claim issues, and it picks up new registrations within a few minutes.
2. **Pick an issue** labelled [easy](https://github.com/IMGIITRoorkee/chakra-frontend/labels/easy), [medium](https://github.com/IMGIITRoorkee/chakra-frontend/labels/medium) or [hard](https://github.com/IMGIITRoorkee/chakra-frontend/labels/hard) that has no assignee. An issue can be claimed only if it has exactly one of these labels.
3. **Comment `/claim`** on it. The bot assigns it to you if the rules below allow it, or replies with the reason it can't. Comment `/unclaim` to give it back.
4. **Open a pull request** that closes it before the claim runs out. A draft pull request counts, so open one early.

| | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Who can claim | 1st years | 1st and 2nd years | 1st and 2nd years |
| Points on merge | 15 | 30 | 60 |
| Most per person in this repo | 3 | 5 | no limit |
| Claim released if no pull request within | 1 day | 2 days | 4 days |

- You can hold at most 2 open issues in this repo and 4 across all MergeFest repos at once. A slot frees up when your pull request is merged, when you `/unclaim`, or when the claim runs out.
- Issues labelled [newcomer](https://github.com/IMGIITRoorkee/chakra-frontend/labels/newcomer) are kept for first-timers: you can claim one only if you have no merged pull request in MergeFest yet and hold no other issue.
- Found a real problem? Open an issue. Once a maintainer labels it, you can claim it even at your limit, and it doesn't count toward the limits. The year rule still applies.
- Points go to the author of the merged pull request for each issue it closes that is assigned to them.

If an issue asks for a proposal, post your plan as a comment first and wait for a maintainer to agree.
The full rules are at <https://mergefest.channeli.in>.

## Setup

The editor needs the backend for sign-in and page data. To run the whole thing, follow the [setup guide in chakra-docker](https://github.com/IMGIITRoorkee/chakra-docker#readme).

For UI work you can run the editor on its own. You need Node.js 24.24.0 (see `.nvmrc`; `nvm use` picks it up) and Yarn 1:

Fork [IMGIITRoorkee/chakra-frontend](https://github.com/IMGIITRoorkee/chakra-frontend) on GitHub, then clone your fork and add the original as `upstream`:

```sh
git clone https://github.com/<your-username>/chakra-frontend.git
cd chakra-frontend
git remote add upstream https://github.com/IMGIITRoorkee/chakra-frontend.git
```

Then:

```sh
cp stencil.env.local .env.local
yarn install --frozen-lockfile
yarn dev
```

Open <http://localhost:3000>. Without a backend, the login page loads but signing in fails; point `.env.local` at your local stack from the setup guide to get further. The end-to-end tests in `e2e/` mock the backend (`e2e/mockApi.js`), so they run without one.

## Checks

CI runs these on every pull request ([`frontend-quality.yml`](.github/workflows/frontend-quality.yml)). Run them before you push:

```sh
yarn lint                                 # ESLint
yarn build                                # production build
npx playwright install chromium           # once
yarn test:e2e                             # end-to-end tests, against `yarn start`
git ls-files '*.js' '*.jsx' '*.sh' '*.yml' | xargs python3 .github/scripts/comment_lint.py
```

`yarn test:e2e` serves the production build, so run `yarn build` first. CI also checks:

- **Copy-paste:** duplicated JavaScript must not grow (`jscpd`).
- **Comments:** no commented-out code, no comment blocks over two lines, no issue numbers, no notes saying which tool wrote the code.

## Pull requests

- Fork the repo, and start each issue on a new branch from an up-to-date `staging`:

  ```sh
  git fetch upstream
  git switch -c <short-branch-name> upstream/staging
  ```

- Open the pull request from that branch in your fork against `staging`. One issue per pull request.
- The description must close the issue (`Closes #12`), and you must be assigned to it. The `Linked issue` check fails without it.
- The description must have a `## Summary` and a `## Test plan` section with real content. The `description` check fails if either is missing or empty. The [pull request template](.github/PULL_REQUEST_TEMPLATE.md) has both.
- The title says what the pull request does, e.g. "Show the page title in the preview tab". Leave out issue numbers and prefixes like `feat:`.
- Commit messages are one line in the imperative, saying what the commit does. Maintainers merge with a merge commit, so every commit in your branch ends up in `staging`: squash "fix typo" commits into the one they fix before asking for review.
- If it isn't finished yet, open it as a draft.
- Add or update tests when you change behaviour.
- Fill in every section of the pull request template, including the **Merge Danger** (can a revert undo it, and what could break) and the AI tools you used.

## Review

Every pull request needs two things before it can be merged:

- **CI passes.** Every check on the pull request must be green.
- **One approving review** from a maintainer. Maintainers are the IMG CMS team in [`.github/CODEOWNERS`](.github/CODEOWNERS), and they are asked to review automatically when you open the pull request.

Reviewers may ask for changes. Push new commits to the same branch instead of opening a new pull request, reply to every comment, and resolve a conversation only once you've dealt with it. A new push dismisses earlier approvals, so ask for a re-review when you're done.

## Ground rules

- For anything visual, attach before and after screenshots at 390, 768 and 1440 px wide, and a short screen recording for anything you click, drag or type into.
- Check keyboard use: every control you add or change must be reachable with Tab and work with Enter or Space, with a visible focus ring.
- Every save goes through `setPageJson` in `redux/actions/Edit` (see the README). Don't add another way to save a page.
- Don't add a dependency without asking on the issue first.

## Reporting bugs and security issues

Open an issue with the bug report template: what you did, what you expected, what happened, and the commit you tested.

Don't open a public issue or pull request for a security problem, such as a way to see or change data you shouldn't. Report it privately as described in [SECURITY.md](SECURITY.md).

## Code of conduct

Be kind, especially to people opening their first pull request. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## AI tools

You can use AI tools, but say which ones in the pull request, and be ready to explain every line of your code.
