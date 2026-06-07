<h1 align="center"> Chakra Frontend 👋</h1>

It is a generator to output xml from ui components developed by user.

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Installation

Clone the repository through https or ssh

Install the dependencies

`yarn` or `npm install`

## Getting Started

First, run the development server:

```bash
yarn dev
# or
npm run dev
```

## Technologies used

- NextJs
- Redux
- Axios

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.jsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Code Formatting

If using vscode

- Add the extension StandardJS - JavaScript Standard Style by Sam Chen
- Add the extension `Prettier-Standard - JavaScript formatter` by numso
- Override your VSCode settings by the following JSON

  ```JSON{

  "editor.tabSize": 2,

  "editor.formatOnSave": true,

  "editor.formatOnSaveTimeout": 1500
  ```

- Override this only in the workspace setting for frontend

## Jenkins Credentials (External Dependency)

The Jenkins pipeline for CI and production deploy depends on credentials that are managed outside this repository.

- Required Jenkins credential IDs:
  - GITHUB_TOKEN (GitHub checks and PR integration)

If these credentials are missing in Jenkins, PR validation/deploy stages will fail even when code is correct.
