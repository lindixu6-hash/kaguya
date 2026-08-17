# Public Recovery Baseline

This branch is a public, non-sensitive build baseline prepared for a possible
Kaguya maintenance pilot. It does not grant maintenance authority or change
the local file and command execution APIs.

## Reproducible Toolchain

- Node.js 18.20.8
- npm 10.8.2
- Immutable install from the committed npm lockfile
- Next.js production build on Ubuntu 22.04
- Read-only GitHub Actions permissions with full-SHA action pins

Run the same checks locally:

```bash
npm install --global npm@10.8.2
npm run verify:recovery
PUPPETEER_SKIP_DOWNLOAD=true npm ci --no-audit --no-fund
npm run build
```

`PUPPETEER_SKIP_DOWNLOAD` avoids downloading a browser binary because the
production build does not execute browser automation.

## Security Boundary

This branch intentionally excludes local filesystem confinement, command
execution controls, deployment changes, and vulnerability details. Security
remediation remains in a private owner-reviewed channel.

## Authority Boundary

This branch may be hosted in a zero-Star fork to obtain CI evidence. A fork
does not inherit upstream Stars and does not imply ownership, collaborator
access, adoption, or endorsement by the original maintainer.
