# flair-ui

flair-ui is FLAIR's web interface: an interactive network topology view, alert dashboard, rule management and audit trail, built for security engineers and auditors who need to trust the output without being networking experts. It talks to `flair-core`'s REST API exclusively — never directly to an agent. See the [FLAIR org overview](https://github.com/flair-security/.github) for how it fits into the ecosystem.

**Status:** pre-MVP scaffolding — no Angular app bootstrapped yet. `flair-ui` is part of FLAIR's initial MVP scope, currently in progress alongside `flair-agent` and `flair-core`.

## Stack

- Angular 20+ (standalone, zoneless)
- TypeScript 5.8+
- D3.js v7
- Tailwind CSS 4
- Node.js 22 LTS

## Getting started

```bash
# Install
npm ci

# Dev server
npm start

# Production build
npm run build

# Unit tests (Jest + Angular Testing Library)
npm test

# E2E tests (Playwright) — requires a running flair-core instance
npx playwright test

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

## Documentation

Docs live in [flair-docs](https://github.com/flair-security/flair-docs) — the docs site itself is still under construction.

## Contributing

See the org-wide [CONTRIBUTING.md](https://github.com/flair-security/.github/blob/main/CONTRIBUTING.md).

## Security

See the org-wide [SECURITY.md](https://github.com/flair-security/.github/blob/main/SECURITY.md) for how to report vulnerabilities.

## License

Apache License 2.0 — see [LICENSE](LICENSE).
