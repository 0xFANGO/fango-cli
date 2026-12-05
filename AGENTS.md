# AGENTS.md

Terminal business card CLI published to npm as `fangge` (`npx fangge`), built with React + Ink + TypeScript and bundled via `tsup`.

## Repository Layout

- `source/cli.tsx` and `source/app.tsx`: CLI entry point and root Ink UI layout.
- `source/data.ts`: Profile, experience, projects, and external links data.
- `source/components/` and `source/hooks/`: Terminal UI widgets (header, mascot, music player, experience, projects, links).
- `tests/smoke.test.mjs`: Minimal build artifact smoke test.

## Commands

Run before opening a pull request:

```sh
pnpm install --frozen-lockfile
pnpm build
npx tsc --noEmit
pnpm test
```

Local interactive preview: `pnpm dev` or `node dist/cli.js`.

## Release Boundary

- Default branch is `master`. All changes go through pull requests with green CI.
- Publishing to npm (`fangge`) and GitHub Releases is manual and triggered by the maintainer only.
