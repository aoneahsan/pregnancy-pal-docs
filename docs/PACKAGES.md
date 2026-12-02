# Package currency — Pregnancy Pal Docs

Checked 2026-12-02 against the stable npm registry. Docusaurus 3.10.2,
React 19.3.1, MDX 3.1.1 and the other direct runtime packages are current.
This repository uses Node 26.14.0, Yarn 4.19.0, and `@types/react` 19.3.3.
The lockfile resolves the current `caniuse-lite` database.

TypeScript remains at `~6.0.3` under the fleet's measured TypeScript 7
toolchain hold. Recheck when the project's Docusaurus and typed tooling gates
support TypeScript 7; retain typecheck and the existing build checks until then.

`yarn install --immutable` reports peer warnings inside the Docusaurus and
Algolia dependency graph. The direct package graph is current, and `yarn
typecheck` and `yarn build` remain the release gates. The build also rejects
the checkout's absolute path in public JavaScript bundles.
