# ABEK Systems — Node.js CI/CD training lab

An isolated demonstration app and instructor/student exercise kit. Node.js runs the build, tests, smoke checks and local HTTP server. Cloudflare Pages hosts the generated HTML/CSS/JavaScript; it does not run a persistent Node.js backend. No database, payments or student personal information are used.

## Run locally

Requires Node.js 22 or later (the training baseline is `.nvmrc`). No third-party application dependencies.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run build
npm start
```

Visit http://127.0.0.1:3000. In a second terminal:

```sh
DEPLOY_URL=http://127.0.0.1:3000 npm run smoke
```

## Delivery process

Feature branch → pull request → Node checks → review → merge to main → build one release artifact → staging deploy and commit smoke check → manually select successful staging run → production environment approval → deploy the same artifact → commit smoke check.

Rollback runs the production workflow with an earlier successful staging run ID and purpose `rollback`. It reuses the retained artifact without rebuilding. Artifacts expire after 30 days, so practise rollback within that window and download evidence before expiry.

## Guides

- [Organization and hosting setup](docs/SETUP.md)
- [Student exercises and instructor marking](docs/EXERCISES.md)
- [Evidence worksheet](evidence/WORKSHEET.md)
- [Current verification status](evidence/STATUS.md)

## Cost boundary

Use a GitHub Free organization, a public demonstration repository, standard Ubuntu Actions runners and two Cloudflare Pages Free projects. Do not enable paid plans, larger runners, paid add-ons or custom domains for this lab. Provider limits still apply. Public source and public deployment logs must contain demonstration data only. This folder must be published as its own repository; never upload the parent company website directory or its `.env`.
