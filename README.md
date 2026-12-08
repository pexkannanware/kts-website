# KTS Professional Finishing School website

Next.js 16 site for [ktsfinishingschool.com](https://ktsfinishingschool.com), served as a standalone
Node container on the shared DigitalOcean droplet.

## Develop

```bash
npm ci
cp .env.example .env.local   # fill in what you need; all settings are optional
npm run dev                  # http://localhost:3000
```

Checks before pushing: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Enquiry form

The enquiry form posts from the visitor's browser straight to a Google Apps Script web app that
saves each enquiry to a Google Sheet. If that fails, it opens the visitor's email app instead.
Setup, columns, validation and spam rules:
[integrations/google-sheets/README.md](integrations/google-sheets/README.md).

## Deploy

Every push to `main` builds the Docker image in GitHub Actions and deploys it to the droplet.
Public settings (`NEXT_PUBLIC_*`) are GitHub Actions variables, baked in at build time.
Details and one-time setup: [DEPLOY.md](DEPLOY.md).
